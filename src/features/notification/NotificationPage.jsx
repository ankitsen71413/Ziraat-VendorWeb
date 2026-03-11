import React, { useState } from "react";
import {
  Bell,
  Package,
  AlertTriangle,
  CheckCircle,
  Info,
  Trash2,
} from "lucide-react";
import ContentWrapper from "@/components/shared/ContentWrapper";
const initialNotifications = [
  {
    id: 1,
    type: "order",
    title: "New Order Received",
    message: "You received an order for 10 units of Crop Guard Insecticide.",
    time: "5 min ago",
    unread: true,
  },
  {
    id: 2,
    type: "stock",
    title: "Low Stock Alert",
    message: "Weed Clear Herbicide stock is running low.",
    time: "20 min ago",
    unread: true,
  },
  {
    id: 3,
    type: "system",
    title: "Vendor Profile Approved",
    message: "Your Ziraat vendor profile has been verified successfully.",
    time: "1 hour ago",
    unread: false,
  },
  {
    id: 4,
    type: "tips",
    title: "Farming Tip",
    message:
      "Use eco-friendly pesticides during early crop stages for better yield.",
    time: "Yesterday",
    unread: false,
  },

  {
    id: 5,
    type: "order",
    title: "Order Shipped",
    message: "Order #ZRT1024 has been successfully shipped to the customer.",
    time: "2 hours ago",
    unread: true,
  },
  {
    id: 6,
    type: "system",
    title: "Product Approved",
    message: "Your product 'Organic Pest Shield' has been approved by admin.",
    time: "3 hours ago",
    unread: false,
  },
  {
    id: 7,
    type: "stock",
    title: "Stock Updated",
    message: "You added 50 units to 'Crop Guard Insecticide' inventory.",
    time: "5 hours ago",
    unread: false,
  },
  {
    id: 8,
    type: "order",
    title: "Order Cancelled",
    message: "Order #ZRT1032 was cancelled by the customer.",
    time: "6 hours ago",
    unread: true,
  },
  {
    id: 9,
    type: "system",
    title: "Password Updated",
    message: "Your account password was successfully changed.",
    time: "Yesterday",
    unread: false,
  },
  {
    id: 10,
    type: "tips",
    title: "Pest Control Advisory",
    message:
      "Monitor crops for early signs of pest infestation during humid weather.",
    time: "2 days ago",
    unread: false,
  },
  {
    id: 11,
    type: "order",
    title: "Bulk Order Received",
    message:
      "A bulk order for 120 units of 'Weed Clear Herbicide' has been placed.",
    time: "2 days ago",
    unread: true,
  },
  {
    id: 12,
    type: "stock",
    title: "Critical Stock Warning",
    message: "Stock for 'Organic Pest Shield' is below 5 units.",
    time: "3 days ago",
    unread: true,
  },
];
const getIcon = (type) => {
  switch (type) {
    case "order":
      return <Package size={20} color="var(--color-primary)" />;
    case "stock":
      return <AlertTriangle size={20} color="var(--color-secondary)" />;
    case "system":
      return <CheckCircle size={20} color="var(--color-primary)" />;
    default:
      return <Info size={20} color="var(--color-muted-text)" />;
  }
};

const NotificationPage = () => {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState("all");

  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, unread: false } : n
      )
    );
  };

  const markAllRead = () => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, unread: false }))
    );
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const filtered =
    filter === "all"
      ? notifications
      : notifications.filter((n) =>
          filter === "unread" ? n.unread : !n.unread
        );

  return (
    <ContentWrapper>
      <div className="min-h-screen bg-[var(--color-muted)] px-4 py-6 sm:px-6 md:px-8">
        <div className="max-w-3xl mx-auto">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

            <div className="flex items-center gap-2">
              <Bell size={26} color="var(--color-primary)" />
              <h2 className="text-lg sm:text-xl font-semibold">
                Notifications
              </h2>

              {unreadCount > 0 && (
                <span className="bg-[var(--color-secondary)] text-white text-xs px-2 py-0.5 rounded-full">
                  {unreadCount} new
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={markAllRead}
                className="border border-[var(--color-border)] px-3 py-1.5 rounded-md bg-[var(--color-white)] text-sm hover:bg-[var(--color-black-hover)] transition"
              >
                Mark all read
              </button>

              <button
                onClick={clearAll}
                className="border border-[var(--color-border)] px-3 py-1.5 rounded-md bg-[var(--color-white)] text-sm hover:bg-[var(--color-black-hover)] transition"
              >
                Clear all
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-5">
            {["all", "unread", "read"].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-3 py-1 rounded-full text-sm border border-[var(--color-border)] transition
                ${
                  filter === type
                    ? "bg-[var(--color-primary)] text-white"
                    : "bg-[var(--color-white)] text-[var(--color-black)] hover:bg-[var(--color-black-hover)]"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Notification List */}
          {filtered.length === 0 ? (
            <div className="text-center p-10 bg-[var(--color-white)] rounded-lg border border-[var(--color-border)]">
              <Bell size={40} color="var(--color-muted-text)" />
              <p className="text-[var(--color-muted-text)] mt-2">
                No notifications yet
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3 max-h-[600px] overflow-y-auto pr-1">

              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="relative flex gap-3 sm:gap-4 p-4 bg-[var(--color-white)] border rounded-lg transition hover:shadow-sm border-[var(--color-border)]"
                >
                  {getIcon(item.type)}

                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">

                      <div className="font-semibold text-[var(--color-black)] text-sm sm:text-base">
                        {item.title}
                      </div>

                      <span className="text-[10px] px-2 py-[2px] rounded-full bg-[var(--color-muted)] text-[var(--color-muted-text)] capitalize">
                        {item.type}
                      </span>
                    </div>

                    <div className="text-sm text-[var(--color-muted-text)] mt-1">
                      {item.message}
                    </div>

                    <div className="text-xs text-[var(--color-black)] mt-2">
                      {item.time}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">

                    {item.unread && (
                      <button
                        onClick={() => markAsRead(item.id)}
                        className="text-xs text-[var(--color-primary)] hover:underline"
                      >
                        mark read
                      </button>
                    )}

                    <button
                      onClick={() => deleteNotification(item.id)}
                      className="text-[var(--color-error)] mt-14"
                    >
                      <Trash2 size={16} />
                    </button>

                  </div>
                </div>
              ))}

            </div>
          )}
        </div>
      </div>
    </ContentWrapper>
  );
};

export default NotificationPage;