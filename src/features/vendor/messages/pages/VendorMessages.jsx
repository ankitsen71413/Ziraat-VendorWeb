import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Mail, MessageSquare, RefreshCw, X } from "lucide-react";
import ContentWrapper from "@/components/shared/ContentWrapper";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";
import axiosInstance from "@/api/client/axiosInstance";
import { useVendorNotifications } from "@/providers/NotificationProvider";

const URL_REGEX = /(https?:\/\/[^\s<]+|www\.[^\s<]+)/gi;

const renderTextWithLinks = (text) => {
  if (!text) return "-";
  const parts = String(text).split(URL_REGEX);
  return parts.map((part, index) => {
    if (/^(https?:\/\/|www\.)/i.test(part)) {
      const href = /^https?:\/\//i.test(part) ? part : `https://${part}`;
      return (
        <a
          key={index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="text-blue-600 underline hover:text-blue-800 break-all"
        >
          {part}
        </a>
      );
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
};

const formatDateTime = (value) => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleString([], {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function VendorMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState([]);
  const [activeMessage, setActiveMessage] = useState(null);
  const { notifications } = useVendorNotifications();

  const fetchMessages = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/api/messages/my");
      const items = Array.isArray(response?.data) ? response.data : [];
      setMessages(items);
    } catch (error) {
      console.error("Failed to fetch vendor messages:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const latestMessageNotifCount = useMemo(
    () =>
      notifications.filter((n) => {
        const alertType =
          n?.detail?.data?.properties?.AlertType ||
          n?.data?.properties?.AlertType ||
          n?.alertType ||
          "";
        return alertType.toLowerCase() === "admin-message";
      }).length,
    [notifications],
  );

  useEffect(() => {
    if (latestMessageNotifCount > 0) {
      fetchMessages();
    }
  }, [latestMessageNotifCount, fetchMessages]);

  const allSelected =
    messages.length > 0 && messages.every((m) => selectedIds.includes(m.id));

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(messages.map((m) => m.id));
    }
  };

  const toggleRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <ContentWrapper>
      <div className="py-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <VendorDashboardHeader
            title="Messages"
            description="View messages sent to your shop by admin"
          />
          <button
            type="button"
            onClick={fetchMessages}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/80 text-xs font-semibold uppercase tracking-wide text-gray-600">
                  <th className="w-12 border-r border-gray-200 px-4 py-3 text-center">
                    <input
                      type="checkbox"
                      checked={allSelected}
                      onChange={toggleSelectAll}
                      aria-label="Select all messages"
                      className="h-4 w-4 cursor-pointer rounded accent-[var(--color-primary)]"
                    />
                  </th>
                  <th className="w-20 border-r border-gray-200 px-4 py-3">
                    S.No.
                  </th>
                  <th className="border-r border-gray-200 px-4 py-3">
                    Content
                  </th>
                  <th className="w-52 px-4 py-3 text-right">Date &amp; Time</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-10 text-center text-gray-500"
                    >
                      Loading messages...
                    </td>
                  </tr>
                ) : messages.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-12 text-center text-gray-500"
                    >
                      <div className="flex flex-col items-center gap-2">
                        <Mail size={28} className="text-gray-300" />
                        <span>No messages received yet.</span>
                      </div>
                    </td>
                  </tr>
                ) : (
                  messages.map((msg, index) => {
                    const isChecked = selectedIds.includes(msg.id);
                    return (
                      <tr
                        key={msg.id}
                        onClick={() => setActiveMessage(msg)}
                        className={`cursor-pointer border-b border-gray-100 transition-colors hover:bg-emerald-50/40 ${
                          isChecked ? "bg-emerald-50/60" : ""
                        }`}
                      >
                        <td
                          className="border-r border-gray-100 px-4 py-3 text-center"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleRow(msg.id)}
                            aria-label={`Select message ${index + 1}`}
                            className="h-4 w-4 cursor-pointer rounded accent-[var(--color-primary)]"
                          />
                        </td>
                        <td className="border-r border-gray-100 px-4 py-3 font-medium text-gray-700">
                          {index + 1}
                        </td>
                        <td className="border-r border-gray-100 px-4 py-3">
                          <div className="flex items-center gap-2 max-w-2xl">
                            {msg.subject && (
                              <span className="shrink-0 font-semibold text-gray-900">
                                {msg.subject} -
                              </span>
                            )}
                            <span className="truncate text-gray-600">
                              {renderTextWithLinks(msg.content)}
                            </span>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-right text-xs text-gray-500">
                          {formatDateTime(msg.createdOn)}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {activeMessage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setActiveMessage(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-3 border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <MessageSquare
                  size={18}
                  style={{ color: "var(--color-primary)" }}
                />
                <h3 className="text-base font-semibold text-gray-900">
                  {activeMessage.subject || "Message"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveMessage(null)}
                className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={18} />
              </button>
            </div>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-gray-700">
              {renderTextWithLinks(activeMessage.content)}
            </p>
            <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-3 text-xs text-gray-500">
              <span>{formatDateTime(activeMessage.createdOn)}</span>
              <button
                type="button"
                onClick={() => setActiveMessage(null)}
                className="rounded-lg bg-gray-100 px-3.5 py-1.5 font-medium text-gray-700 hover:bg-gray-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </ContentWrapper>
  );
}
