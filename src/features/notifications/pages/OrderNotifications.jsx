import ContentWrapper from "@/components/shared/ContentWrapper";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";
import { useVendorNotifications } from "@/providers/NotificationProvider";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  PackageCheck,
  PackagePlus,
  Truck,
  CircleDollarSign,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";

// ─────────────────────────────────────────
// Data extraction — handles the real SignalR shape:
// { id, notificationName, data: { properties: {...} }, entityId, severity, createdOn }
// Falls back to flatter shapes for safety.
// ─────────────────────────────────────────
const getProps = (n) => {
  if (typeof n === "string") return {};
  return n?.detail?.data?.properties || n?.data?.properties || n || {};
};

const getTitle = (n) => {
  const p = getProps(n);
  return p.Title || n?.title || "Notification";
};

const getMessage = (n) => {
  if (typeof n === "string") return n;
  const p = getProps(n);
  return p.Message || n?.message || n?.text || "New order update";
};

const getOrderId = (n) => {
  const p = getProps(n);
  return p.OrderId || n?.orderId || n?.orderid || n?.detail?.entityId || null;
};

const getAlertType = (n) => {
  const p = getProps(n);
  return (p.AlertType || n?.alertType || "").toLowerCase();
};

const getSeverity = (n) => {
  const p = getProps(n);
  return Number(n?.detail?.severity ?? p.severity ?? n?.severity ?? 1);
};

const getTimestamp = (n) => {
  return (
    n?.detail?.createdOn || n?.createdOn || n?.timestamp || n?.date || null
  );
};

// ─────────────────────────────────────────
// Icon + accent color per alert type
// ─────────────────────────────────────────
const alertVisuals = {
  "order-placed": { icon: PackagePlus, accent: "var(--color-primary)" },
  "order-updated": { icon: RefreshCw, accent: "var(--color-secondary)" },
  "order-shipped": { icon: Truck, accent: "var(--color-secondary)" },
  "order-delivered": { icon: PackageCheck, accent: "var(--color-primary)" },
  payment: { icon: CircleDollarSign, accent: "var(--color-primary)" },
  settlement_reminder: {
    icon: CircleDollarSign,
    accent: "var(--color-secondary)",
  },
};

const getVisual = (n) => {
  const type = getAlertType(n);
  if (alertVisuals[type]) return alertVisuals[type];
  const severity = getSeverity(n);
  if (severity >= 3)
    return { icon: AlertTriangle, accent: "var(--color-error)" };
  return { icon: Bell, accent: "var(--color-primary)" };
};

// ─────────────────────────────────────────
// Relative time — "2m ago", "3h ago", falls back to a date for older items
// ─────────────────────────────────────────
const formatRelativeTime = (dateStr) => {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return "";

  const diffMs = Date.now() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffSec < 60) return "Just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay < 7) return `${diffDay}d ago`;

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year:
      date.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined,
  });
};

const OrderNotifications = () => {
  const { notifications, markAllAsRead } = useVendorNotifications();
  const navigate = useNavigate();

  useEffect(() => {
    markAllAsRead?.();
  }, []);

  const handleNotificationClick = (n) => {
    const orderId = getOrderId(n);
    if (orderId) {
      navigate(`/single-order-details/${orderId}`);
    }
  };

  return (
    <div>
      <ContentWrapper compactScreen>
        <div className="py-8">
          <VendorDashboardHeader
            title="Order Notifications"
            description="Stay on top of new orders, status changes, and updates from your customers in real time"
          />
        </div>

        <div className="bg-[var(--color-white)] rounded-[24px] border border-[var(--color-border)] shadow-sm overflow-hidden">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center px-6">
              <div className="w-14 h-14 rounded-2xl bg-[var(--color-muted)] flex items-center justify-center mb-4">
                <PackageCheck
                  size={24}
                  className="text-[var(--color-muted-text)]"
                />
              </div>
              <p className="text-[14px] font-semibold text-[var(--color-black)]">
                No notifications yet
              </p>
              <p className="text-[12.5px] text-[var(--color-muted-text)] mt-1 max-w-[280px]">
                You'll see new order updates and customer activity here as they
                come in.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--color-border)]">
              {notifications.map((n, i) => {
                const orderId = getOrderId(n);
                const title = getTitle(n);
                const message = getMessage(n);
                const time = formatRelativeTime(getTimestamp(n));
                const { icon: Icon, accent } = getVisual(n);
                const clickable = Boolean(orderId);

                return (
                  <li
                    key={n?.detail?.id ?? n?.id ?? i}
                    onClick={() => clickable && handleNotificationClick(n)}
                    className={`flex items-start gap-3.5 px-5 py-4 transition-colors ${
                      clickable
                        ? "cursor-pointer hover:bg-[var(--color-muted)]"
                        : ""
                    }`}
                  >
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${accent} 12%, transparent)`,
                        color: accent,
                      }}
                    >
                      <Icon size={17} strokeWidth={2} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-[13.5px] font-semibold text-[var(--color-black)] truncate">
                          {title}
                        </p>
                        {time && (
                          <span className="text-[11px] text-[var(--color-muted-text)] whitespace-nowrap shrink-0">
                            {time}
                          </span>
                        )}
                      </div>

                      <p className="text-[13px] text-[var(--color-muted-text)] mt-0.5 leading-relaxed">
                        {message}
                      </p>

                      {orderId && (
                        <span
                          className="inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded-full text-[11px] font-medium"
                          style={{
                            backgroundColor: `color-mix(in srgb, ${accent} 10%, transparent)`,
                            color: accent,
                          }}
                        >
                          Order #{orderId}
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </ContentWrapper>
    </div>
  );
};

export default OrderNotifications;
