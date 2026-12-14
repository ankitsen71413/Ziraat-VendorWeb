import ContentWrapper from "@/components/shared/ContentWrapper";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";
import { useVendorNotifications } from "@/providers/NotificationProvider";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  PackageCheck,
  PackagePlus,
  Truck,
  CircleDollarSign,
  AlertTriangle,
  RefreshCw,
  Trash2,
  X,
  CheckSquare,
  Square,
  ListChecks,
  MessageSquare,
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

const getId = (n, fallbackIndex) =>
  n?.detail?.id ?? n?.id ?? `idx-${fallbackIndex}`;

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
  "admin-message": {
    icon: MessageSquare,
    accent: "var(--color-primary)",
  },
  "verification-approved": {
    icon: PackageCheck,
    accent: "var(--color-primary)",
  },
  "verification-rejected": {
    icon: AlertTriangle,
    accent: "var(--color-error)",
  },
  "license-expiry": {
    icon: AlertTriangle,
    accent: "var(--color-error)",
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
  const {
    notifications,
    markAllAsRead,
    // Optional provider methods — used if present, otherwise we fall back
    // to hiding items locally so the UI still works end-to-end.
    deleteNotification,
    deleteNotifications,
    clearAllNotifications,
  } = useVendorNotifications();

  const navigate = useNavigate();

  // ── ON-VIEW AUTO-CLEAR ──────────────────────────────────────────────
  // The moment this page mounts, we snapshot whatever the provider
  // currently has (so the user still sees what they came here to see),
  // then immediately purge the underlying store (localStorage) so read
  // notifications don't sit there forever piling up. All rendering below
  // reads from this local snapshot, not the live `notifications` array,
  // so the screen doesn't go blank the instant storage is cleared.
  const [displayNotifications, setDisplayNotifications] = useState([]);
  const hasSnapshotted = useRef(false);

  useEffect(() => {
    if (hasSnapshotted.current) return;
    hasSnapshotted.current = true;

    setDisplayNotifications(notifications);
    markAllAsRead?.();

    // Purge the store now that we've taken our snapshot — this is what
    // stops read notifications from accumulating in localStorage.
    if (clearAllNotifications) {
      clearAllNotifications();
    } else if (deleteNotifications) {
      const ids = notifications.map((n, i) => getId(n, i));
      if (ids.length) deleteNotifications(ids);
    } else if (deleteNotification) {
      notifications.forEach((n, i) => deleteNotification(getId(n, i)));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Local fallback so delete works visually even if the provider
  // doesn't yet expose delete methods.
  const [hiddenIds, setHiddenIds] = useState(() => new Set());

  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState(() => new Set());

  const visibleNotifications = useMemo(
    () =>
      displayNotifications
        .map((n, i) => ({ n, id: getId(n, i) }))
        .filter(({ id }) => !hiddenIds.has(id)),
    [displayNotifications, hiddenIds],
  );

  const allSelected =
    visibleNotifications.length > 0 &&
    selectedIds.size === visibleNotifications.length;

  const handleNotificationClick = (n, id) => {
    if (selectMode) {
      toggleSelect(id);
      return;
    }
    const orderId = getOrderId(n);
    if (orderId) {
      navigate(`/single-order-details/${orderId}`);
    }
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(visibleNotifications.map(({ id }) => id)));
    }
  };

  const exitSelectMode = () => {
    setSelectMode(false);
    setSelectedIds(new Set());
  };

  const removeIdsLocally = (ids) => {
    setHiddenIds((prev) => {
      const next = new Set(prev);
      ids.forEach((id) => next.add(id));
      return next;
    });
  };

  const handleDeleteSingle = async (e, id) => {
    e.stopPropagation();
    try {
      if (deleteNotification) {
        await deleteNotification(id);
      }
    } finally {
      removeIdsLocally([id]);
      setSelectedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  };

  const handleDeleteSelected = async () => {
    const ids = Array.from(selectedIds);
    if (ids.length === 0) return;
    try {
      if (deleteNotifications) {
        await deleteNotifications(ids);
      } else if (deleteNotification) {
        await Promise.all(ids.map((id) => deleteNotification(id)));
      }
    } finally {
      removeIdsLocally(ids);
      exitSelectMode();
    }
  };

  const handleDeleteAll = async () => {
    const ids = visibleNotifications.map(({ id }) => id);
    if (ids.length === 0) return;
    try {
      if (clearAllNotifications) {
        await clearAllNotifications();
      } else if (deleteNotifications) {
        await deleteNotifications(ids);
      } else if (deleteNotification) {
        await Promise.all(ids.map((id) => deleteNotification(id)));
      }
    } finally {
      removeIdsLocally(ids);
      exitSelectMode();
    }
  };

  const hasNotifications = visibleNotifications.length > 0;

  return (
    <div>
      <ContentWrapper compactScreen>
        <div className="mb-6">
          <div className="py-8 flex items-start justify-between gap-4 ">
            <VendorDashboardHeader
              title="Order Notifications"
              description="Stay on top of new orders, status changes, and updates from your customers in real time"
            />

            {hasNotifications && !selectMode && (
              <button
                onClick={() => setSelectMode(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12.5px] font-medium border border-[var(--color-border)] text-[var(--color-black)] hover:bg-[var(--color-muted)] transition-colors shrink-0 mt-1"
              >
                <ListChecks size={15} />
                Select
              </button>
            )}
          </div>

          {/* Contextual selection action bar */}
          {selectMode && (
            <div className="flex items-center justify-between gap-3 mb-4 px-4 py-3 rounded-2xl bg-[var(--color-muted)] border border-[var(--color-border)]">
              <button
                onClick={toggleSelectAll}
                className="flex items-center gap-2 text-[13px] font-medium text-[var(--color-black)]"
              >
                {allSelected ? (
                  <CheckSquare
                    size={17}
                    className="text-[var(--color-primary)]"
                  />
                ) : (
                  <Square
                    size={17}
                    className="text-[var(--color-muted-text)]"
                  />
                )}
                {allSelected ? "Deselect all" : "Select all"}
                <span className="text-[var(--color-muted-text)] font-normal">
                  ({selectedIds.size} selected)
                </span>
              </button>

              <div className="flex items-center gap-2">
                {selectedIds.size > 0 ? (
                  <button
                    onClick={handleDeleteSelected}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12.5px] font-medium bg-[var(--color-error)] text-white hover:opacity-90 transition-opacity"
                  >
                    <Trash2 size={14} />
                    Delete ({selectedIds.size})
                  </button>
                ) : (
                  <button
                    onClick={handleDeleteAll}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12.5px] font-medium border border-[var(--color-error)] text-[var(--color-error)] hover:bg-[var(--color-error)]/10 transition-colors"
                  >
                    <Trash2 size={14} />
                    Delete all
                  </button>
                )}

                <button
                  onClick={exitSelectMode}
                  className="flex items-center justify-center w-8 h-8 rounded-full text-[var(--color-muted-text)] hover:bg-[var(--color-white)] transition-colors"
                  aria-label="Cancel selection"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          )}

          <div className="bg-[var(--color-white)] rounded-[24px] border border-[var(--color-border)] shadow-sm overflow-hidden">
            {!hasNotifications ? (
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
                  You'll see new order updates and customer activity here as
                  they come in.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-[var(--color-border)]">
                {visibleNotifications.map(({ n, id }) => {
                  const orderId = getOrderId(n);
                  const title = getTitle(n);
                  const message = getMessage(n);
                  const time = formatRelativeTime(getTimestamp(n));
                  const { icon: Icon, accent } = getVisual(n);
                  const clickable = selectMode || Boolean(orderId);
                  const isSelected = selectedIds.has(id);

                  return (
                    <li
                      key={id}
                      onClick={() =>
                        clickable && handleNotificationClick(n, id)
                      }
                      className={`flex items-start gap-3.5 px-5 py-4 transition-colors ${
                        clickable
                          ? "cursor-pointer hover:bg-[var(--color-muted)]"
                          : ""
                      } ${isSelected ? "bg-[var(--color-muted)]" : ""}`}
                    >
                      {selectMode && (
                        <div className="pt-1.5 shrink-0">
                          {isSelected ? (
                            <CheckSquare
                              size={18}
                              className="text-[var(--color-primary)]"
                            />
                          ) : (
                            <Square
                              size={18}
                              className="text-[var(--color-muted-text)]"
                            />
                          )}
                        </div>
                      )}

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
                          <div className="flex items-center gap-2 shrink-0">
                            {time && (
                              <span className="text-[11px] text-[var(--color-muted-text)] whitespace-nowrap">
                                {time}
                              </span>
                            )}
                            {!selectMode && (
                              <button
                                onClick={(e) => handleDeleteSingle(e, id)}
                                className="flex items-center justify-center w-7 h-7 rounded-full text-[var(--color-muted-text)] hover:bg-[var(--color-error)]/10 hover:text-[var(--color-error)] transition-colors"
                                aria-label="Delete notification"
                              >
                                <Trash2 size={14} />
                              </button>
                            )}
                          </div>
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
        </div>
      </ContentWrapper>
    </div>
  );
};

export default OrderNotifications;
