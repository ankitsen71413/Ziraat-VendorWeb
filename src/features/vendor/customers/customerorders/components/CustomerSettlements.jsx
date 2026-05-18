import React, { useState } from "react";
import {
  CircleDollarSign,
  Clock3,
  Bell,
  Plus,
  ReceiptIcon,
  Wallet,
  X,
  Send,
  ShoppingBag,
} from "lucide-react";
import RecordSettlementModal from "./RecordSettlementModal";

// ─── constants ───────────────────────────────────────────────
const ORDER_TOTAL = 12690;

const initialSettlements = [
  {
    id: "S-001",
    date: "2026-05-01",
    amount: 5000,
    method: "Cash",
    transactionId: "",
    note: "First advance payment",
  },
  {
    id: "S-002",
    date: "2026-05-04",
    amount: 3000,
    method: "UPI",
    transactionId: "UPI45896321",
    note: "Second instalment",
  },
  {
    id: "S-003",
    date: "2026-05-06",
    amount: 1500,
    method: "Bank Transfer",
    transactionId: "BNK78451236",
    note: "",
  },
];

const fmt = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

const getStatus = (collected, total) => {
  if (collected <= 0)
    return { label: "Unsettled", cls: "bg-red-50 text-red-700" };
  if (collected >= total)
    return { label: "Fully Settled", cls: "bg-green-50 text-green-800" };
  return { label: "Partially Settled", cls: "bg-amber-50 text-amber-800" };
};

const METHOD_BADGE = {
  Cash: "bg-green-50  text-green-800",
  UPI: "bg-blue-50   text-blue-800",
  "Bank Transfer": "bg-purple-50 text-purple-800",
  Card: "bg-teal-50   text-teal-800",
  Cheque: "bg-orange-50 text-orange-800",
};

// ─── SlidePanel ──────────────────────────────────────────────
const SlidePanel = ({ open, onClose, settlements }) => {
  let running = ORDER_TOTAL;
  const rows = settlements.map((s) => {
    running -= s.amount;
    return { ...s, balanceAfter: running };
  });

  const totalCollected = settlements.reduce((s, e) => s + e.amount, 0);

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/30 z-40 transition-opacity duration-200 ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />
      <div
        style={{ fontFamily: "'Poppins', sans-serif" }}
        className={`fixed top-0 right-0 bottom-0 w-[560px] max-w-[96vw] bg-white border-l border-gray-200
          z-50 flex flex-col transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-start justify-between px-5 py-4 border-b border-gray-200">
          <div>
            <p className="text-sm font-semibold text-gray-800">
              Settlement history
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              {settlements.length} entries · {fmt(totalCollected)} collected
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-500 transition-colors"
          >
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-xs border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  {[
                    "#",
                    "Date",
                    "Amount",
                    "Txn ID",
                    "Method",
                    "Balance",
                    "Note",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left pb-3 pr-3 font-semibold text-gray-400 whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-gray-100 last:border-0"
                  >
                    <td className="py-3 pr-3 text-gray-400">{row.id}</td>
                    <td className="py-3 pr-3 text-gray-700 whitespace-nowrap">
                      {new Date(row.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="py-3 pr-3 font-semibold text-green-700">
                      {fmt(row.amount)}
                    </td>
                    <td className="py-3 pr-3 text-gray-400 max-w-[100px] truncate">
                      {row.transactionId || "—"}
                    </td>
                    <td className="py-3 pr-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${METHOD_BADGE[row.method] || ""}`}
                      >
                        {row.method}
                      </span>
                    </td>
                    <td
                      className={`py-3 pr-3 font-semibold ${
                        row.balanceAfter <= 0
                          ? "text-green-700"
                          : "text-amber-700"
                      }`}
                    >
                      {row.balanceAfter <= 0
                        ? "Cleared"
                        : fmt(row.balanceAfter)}
                    </td>
                    <td className="py-3 text-gray-400">{row.note || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

// ─── RemindSettlementModal ────────────────────────────────────
const RemindSettlementModal = ({
  open,
  onClose,
  remaining,
  onSendReminder,
}) => {
  const [sent, setSent] = useState(false);

  const remainingAmount = Number(remaining);

  const defaultTitle = "Payment Reminder";
  const defaultMessage = `You have a pending payment of ₹${remainingAmount.toLocaleString(
    "en-IN",
  )} for Order #ORD-2026. Kindly clear the dues at the earliest.`;

  const [title, setTitle] = useState(defaultTitle);
  const [message, setMessage] = useState(defaultMessage);
  const [customAmount, setCustomAmount] = useState(String(remainingAmount));

  // Sync if remaining changes (e.g. after new settlement added)
  React.useEffect(() => {
    const amt = Number(remaining);
    setCustomAmount(String(amt));
    setMessage(
      `You have a pending payment of ₹${amt.toLocaleString("en-IN")} for Order #ORD-2026. Kindly clear the dues at the earliest.`,
    );
  }, [remaining]);

  const handleSend = async () => {
    const finalAmount = Number(customAmount) || remainingAmount;

    await onSendReminder?.({
      notification: {
        title,
        body: message,
      },
      title,
      body: message,
      data: {
        type: "settlement_reminder",
        orderId: "ORD-2026",
        remainingAmount: String(finalAmount),
      },
    });

    setSent(true);
    setTimeout(() => {
      setSent(false);
      onClose();
    }, 1800);
  };

  const handleClose = () => {
    setSent(false);
    onClose();
  };

  if (!open) return null;

  const inputCls = `
    w-full rounded-xl border border-[var(--color-border)]
    bg-[var(--color-muted)] text-[var(--color-black)]
    text-[13px] px-3 py-2.5 outline-none
    focus:border-[var(--color-secondary)]
    transition placeholder:text-[var(--color-muted-text)]
  `;

  const labelCls =
    "text-[11px] font-semibold text-[var(--color-muted-text)] uppercase tracking-wider mb-1.5 block";

  return (
    <>
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-black/40 z-40 transition-opacity duration-200"
      />
      <div
        style={{ fontFamily: "'Poppins', sans-serif" }}
        className="fixed inset-0 z-50 flex items-center justify-center px-4"
      >
        <div className="w-full max-w-md bg-[var(--color-white)] rounded-[24px] border border-[var(--color-border)] shadow-xl p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-50 flex items-center justify-center shrink-0">
                <Bell size={20} className="text-amber-600" />
              </div>
              <div>
                <p className="text-[15px] font-semibold text-[var(--color-black)]">
                  Remind Settlement
                </p>
                <p className="text-xs text-[var(--color-muted-text)] mt-0.5">
                  Customize and send a payment reminder
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="w-8 h-8 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-500 transition-colors shrink-0"
            >
              <X size={15} />
            </button>
          </div>

          {/* Pending Amount Input */}
          <div className="mb-4">
            <label className={labelCls}>Pending Amount (₹)</label>
            <input
              type="number"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className={inputCls}
              placeholder="Enter pending amount"
            />
          </div>

          {/* Notification Title Input */}
          <div className="mb-4">
            <label className={labelCls}>Notification Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputCls}
              placeholder="Enter notification title"
            />
          </div>

          {/* Message Input */}
          <div className="mb-5">
            <label className={labelCls}>Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className={`${inputCls} resize-none leading-relaxed`}
              placeholder="Enter reminder message"
            />
          </div>

          {/* Footer */}
          <div className="flex gap-3">
            <button
              onClick={handleClose}
              className="
                flex-1 h-11 rounded-xl
                border border-[var(--color-border)]
                bg-[var(--color-white)]
                hover:bg-[var(--color-muted)]
                text-[var(--color-black)]
                text-sm font-semibold
                transition
              "
            >
              Cancel
            </button>
            <button
              onClick={handleSend}
              disabled={sent}
              className="
                flex-[2] h-11 rounded-xl
                bg-[var(--color-secondary)]
                hover:bg-[var(--color-secondary-hover)]
                text-white text-sm font-semibold
                transition flex items-center justify-center gap-2
                disabled:opacity-70
              "
            >
              {sent ? (
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Reminder Sent!
                </>
              ) : (
                <>
                  <Send size={15} />
                  Send Reminder
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

// ─── Toast ───────────────────────────────────────────────────
const Toast = ({ show }) => (
  <div
    className={`fixed bottom-6 right-6 z-[999] flex items-center gap-2 bg-green-50 text-[var(--color-primary)]
      rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300
      ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"}`}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-4 h-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
    Settlement recorded
  </div>
);

// ─── Main ────────────────────────────────────────────────────
const CustomerSettlements = ({ onSendReminder }) => {
  const [settlements, setSettlements] = useState(initialSettlements);
  const [showPanel, setShowPanel] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showRemind, setShowRemind] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const totalCollected = settlements.reduce((s, e) => s + e.amount, 0);
  const remaining = Math.max(0, ORDER_TOTAL - totalCollected);
  const status = getStatus(totalCollected, ORDER_TOTAL);

  const handleAddSettlement = (entry) => {
    setSettlements((prev) => [
      ...prev,
      {
        id: `S-${String(prev.length + 1).padStart(3, "0")}`,
        ...entry,
      },
    ]);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2800);
  };

  const handleReminder = async (payload) => {
    await onSendReminder?.(payload);
  };

  return (
    <div className="mt-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <div className="border border-[var(--color-border)] rounded-[28px] bg-[var(--color-white)] shadow-sm p-5">
        {/* Header Row */}
        <div className="flex items-center justify-between mb-5 gap-4">
          {/* Left */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-[var(--color-secondary)] flex items-center justify-center text-[var(--color-white)] shadow-sm shrink-0">
              <ReceiptIcon size={20} strokeWidth={2} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-[17px] font-semibold text-[var(--color-black)] tracking-tight">
                  Settlement Summary
                </h2>
                <span
                  className={`text-[11px] font-semibold px-3 py-1 rounded-full border border-[var(--color-border)] whitespace-nowrap ${status.cls}`}
                >
                  {status.label}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-[var(--color-muted-text)]">
                  Order #
                  <span className="font-semibold text-[var(--color-black)] ml-1">
                    ORD-2026
                  </span>
                </span>
                <span className="w-1 h-1 rounded-full bg-[var(--color-border)]" />
                <span className="text-xs text-[var(--color-muted-text)]">
                  {settlements.length} entries
                </span>
              </div>
            </div>
          </div>

          {/* Right buttons */}
          <div className="flex items-center gap-2 shrink-0">
            {/* View Orders */}
            <button
              onClick={() =>
                document
                  .getElementById("customer-orders-table")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="
                h-10 px-4
                flex items-center gap-2
                rounded-xl
                border border-[var(--color-border)]
                bg-[var(--color-white)]
                hover:bg-[var(--color-muted)]
                text-[var(--color-black)]
                hover:text-[var(--color-primary)]
                shadow-sm hover:shadow-md
                transition-all duration-300
              "
            >
              <ShoppingBag size={16} />
              <span className="text-[13px] font-medium">View Orders</span>
            </button>

            {/* Remind Settlement */}
            <button
              onClick={() => setShowRemind(true)}
              className="
                h-10 px-4
                flex items-center gap-2
                rounded-xl
                border border-[var(--color-border)]
                bg-[var(--color-white)]
                hover:bg-[var(--color-muted)]
                text-[var(--color-black)]
                hover:text-[var(--color-primary)]
                shadow-sm hover:shadow-md
                transition-all duration-300
              "
            >
              <Bell size={16} />
              <span className="text-[13px] font-medium">Remind Settlement</span>
            </button>

            {/* Add Settlement */}
            <button
              onClick={() => setShowModal(true)}
              className="
                h-10 px-4
                flex items-center gap-2
                rounded-xl
                bg-[var(--color-secondary)]
                hover:bg-[var(--color-secondary-hover)]
                text-[var(--color-white)]
                shadow-sm hover:shadow-md
                transition-all duration-300
              "
            >
              <Plus size={16} />
              <span className="text-[13px] font-medium">Add Settlement</span>
            </button>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-5">
          {/* Order Total */}
          <div className="h-[138px] rounded-[24px] border border-[var(--color-border)] bg-[var(--color-white)] p-5 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[var(--color-muted-text)]">
                  Order Total
                </p>
                <h3 className="text-[26px] font-bold text-[var(--color-black)] mt-2 leading-none">
                  {fmt(ORDER_TOTAL)}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[var(--color-muted)] flex items-center justify-center shrink-0">
                <Wallet size={21} className="text-[var(--color-black)]" />
              </div>
            </div>
            <p className="text-[12px] text-[var(--color-muted-text)] font-medium">
              {settlements.length} payments
            </p>
          </div>

          {/* Collected */}
          <div className="h-[138px] rounded-[24px] border border-[var(--color-border)] bg-[var(--color-white)] p-5 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[var(--color-primary)]">
                  Collected
                </p>
                <h3 className="text-[26px] font-bold text-[var(--color-primary)] mt-2 leading-none">
                  {fmt(totalCollected)}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[var(--color-muted)] flex items-center justify-center shrink-0">
                <CircleDollarSign
                  size={21}
                  className="text-[var(--color-primary)]"
                />
              </div>
            </div>
            <p className="text-[12px] text-[var(--color-muted-text)] font-medium">
              Received payment
            </p>
          </div>

          {/* Remaining */}
          <div className="h-[138px] rounded-[24px] border border-[var(--color-border)] bg-[var(--color-white)] p-5 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[var(--color-secondary)]">
                  Remaining
                </p>
                <h3 className="text-[26px] font-bold text-[var(--color-secondary)] mt-2 leading-none">
                  {fmt(remaining)}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[var(--color-muted)] flex items-center justify-center shrink-0">
                <Clock3 size={21} className="text-[var(--color-secondary)]" />
              </div>
            </div>
            <p className="text-[12px] text-[var(--color-muted-text)] font-medium">
              Pending collection
            </p>
          </div>
        </div>
      </div>

      {/* Slide panel */}
      <SlidePanel
        open={showPanel}
        onClose={() => setShowPanel(false)}
        settlements={settlements}
      />

      {/* Record Settlement Modal */}
      <RecordSettlementModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleAddSettlement}
        remaining={remaining}
      />

      {/* Remind Settlement Modal */}
      <RemindSettlementModal
        open={showRemind}
        onClose={() => setShowRemind(false)}
        remaining={remaining}
        onSendReminder={handleReminder}
      />

      {/* Toast */}
      <Toast show={showToast} />
    </div>
  );
};

export default CustomerSettlements;
