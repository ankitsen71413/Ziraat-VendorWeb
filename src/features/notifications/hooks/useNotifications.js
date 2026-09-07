import { useEffect, useRef, useState } from "react";
import * as signalR from "@microsoft/signalr";
import { getItemFromLocalStorage } from "@/utils/localStorage";

const HUB_URL = `${import.meta.env.VITE_ZIRAAT_BASE_URL}signalr`;

export function useVendorNotifications() {
  const connectionRef = useRef(null);
  const [notifications, setNotifications] = useState([]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const token = getItemFromLocalStorage("vendor_token");
    if (!token) return; // don't attempt connection if vendor isn't logged in

    const connection = new signalR.HubConnectionBuilder()
      .withUrl(HUB_URL, {
        // re-invoked on every (re)connect, so it always grabs the latest token
        accessTokenFactory: () => getItemFromLocalStorage("vendor_token"),
      })
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Warning)
      .build();

    connection.on("getNotification", (notification) => {
      setNotifications((prev) => [notification, ...prev]);
    });

    connection.onreconnected(() => {
      setIsConnected(true);
      // Some backends require re-registering after a reconnect
      // since a reconnect can get a new connectionId
      connection
        .invoke("Register")
        .catch((err) => console.error("Re-register failed:", err));
    });

    connection.onreconnecting(() => setIsConnected(false));
    connection.onclose(() => setIsConnected(false));

    connection
      .start()
      .then(async () => {
        setIsConnected(true);
        await connection.invoke("Register");
      })
      .catch((err) => console.error("SignalR connection failed:", err));

    connectionRef.current = connection;

    return () => {
      if (
        connectionRef.current?.state === signalR.HubConnectionState.Connected
      ) {
        connectionRef.current.stop();
      }
    };
  }, []);

  return { notifications, isConnected };
}
