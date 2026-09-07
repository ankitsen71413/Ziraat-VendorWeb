import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import * as signalR from "@microsoft/signalr";
import { getItemFromLocalStorage } from "@/utils/localStorage";

const API_BASE_URL = import.meta.env.VITE_ZIRAAT_BASE_URL?.replace(/\/+$/, "");
const HUB_URL = `${API_BASE_URL}/signalr`;

const MAX_STORED_NOTIFICATIONS = 50;

const NotificationsContext = createContext(null);

// ─────────────────────────────────────────
// Storage helpers — scoped per vendor so switching accounts
// on the same browser doesn't leak notifications between them.
// ─────────────────────────────────────────
const getStorageKey = (vendorId) =>
  `vendor_notifications_${vendorId || "anon"}`;
const getUnreadStorageKey = (vendorId) =>
  `vendor_notifications_unread_${vendorId || "anon"}`;

const loadStoredNotifications = (vendorId) => {
  try {
    const raw = localStorage.getItem(getStorageKey(vendorId));
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error("Failed to parse stored notifications:", err);
    return [];
  }
};

const saveStoredNotifications = (vendorId, notifications) => {
  try {
    localStorage.setItem(
      getStorageKey(vendorId),
      JSON.stringify(notifications.slice(0, MAX_STORED_NOTIFICATIONS)),
    );
  } catch (err) {
    console.error("Failed to persist notifications:", err);
  }
};

const loadStoredUnreadCount = (vendorId) => {
  const raw = localStorage.getItem(getUnreadStorageKey(vendorId));
  const n = Number(raw);
  return Number.isFinite(n) ? n : 0;
};

const saveStoredUnreadCount = (vendorId, count) => {
  localStorage.setItem(getUnreadStorageKey(vendorId), String(count));
};

// ─────────────────────────────────────────
// Identity for a notification — used to dedupe SignalR redeliveries
// on reconnect (falls back to a content hash if no id is present).
// ─────────────────────────────────────────
const getNotificationId = (n) => {
  return (
    n?.detail?.id ||
    n?.id ||
    `${n?.detail?.entityId || ""}_${n?.detail?.createdOn || ""}`
  );
};

export function NotificationsProvider({ children }) {
  const connectionRef = useRef(null);
  const vendorIdRef = useRef(null);

  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const getToken = () => {
      const token = getItemFromLocalStorage("vendor_token");
      return token?.replace(/^Bearer\s+/i, "") || "";
    };

    const vendorId = getItemFromLocalStorage("vendor_id");
    vendorIdRef.current = vendorId;

    if (!getToken()) return;

    // ── Rehydrate from localStorage before the live connection starts ──
    setNotifications(loadStoredNotifications(vendorId));
    setUnreadCount(loadStoredUnreadCount(vendorId));

    const connection = new signalR.HubConnectionBuilder()
      .withUrl(HUB_URL, {
        accessTokenFactory: getToken,
      })
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Warning)
      .build();

    connection.on("getNotification", (notification) => {
      console.log("SignalR notification:", notification);

      setNotifications((prev) => {
        const incomingId = getNotificationId(notification);
        // ── Skip duplicates SignalR may redeliver on reconnect ──
        if (prev.some((n) => getNotificationId(n) === incomingId)) {
          return prev;
        }
        const next = [notification, ...prev].slice(0, MAX_STORED_NOTIFICATIONS);
        saveStoredNotifications(vendorIdRef.current, next);
        return next;
      });

      setUnreadCount((prev) => {
        const next = prev + 1;
        saveStoredUnreadCount(vendorIdRef.current, next);
        return next;
      });
    });

    connection.onreconnected(async () => {
      setIsConnected(true);
      try {
        const registration = await connection.invoke("Register");
        console.log("SignalR re-registered:", registration);
      } catch (err) {
        console.error("Re-register failed:", err);
      }
    });

    connection.onreconnecting(() => {
      setIsConnected(false);
    });

    connection.onclose((error) => {
      setIsConnected(false);
      if (error) {
        console.error("SignalR connection closed:", error);
      }
    });

    connection
      .start()
      .then(async () => {
        setIsConnected(true);
        const registration = await connection.invoke("Register");
        console.log("SignalR registered:", registration);
      })
      .catch((err) => {
        setIsConnected(false);
        console.error("SignalR connection failed:", err);
      });

    connectionRef.current = connection;

    return () => {
      const currentConnection = connectionRef.current;

      if (
        currentConnection &&
        currentConnection.state !== signalR.HubConnectionState.Disconnected
      ) {
        currentConnection.stop();
      }

      connectionRef.current = null;
    };
  }, []);

  const markAllAsRead = () => {
    setUnreadCount(0);
    saveStoredUnreadCount(vendorIdRef.current, 0);
  };

  return (
    <NotificationsContext.Provider
      value={{
        notifications,
        unreadCount,
        isConnected,
        markAllAsRead,
      }}
    >
      {children}
    </NotificationsContext.Provider>
  );
}

export function useVendorNotifications() {
  const ctx = useContext(NotificationsContext);

  if (!ctx) {
    throw new Error(
      "useVendorNotifications must be used within a NotificationsProvider",
    );
  }

  return ctx;
}
