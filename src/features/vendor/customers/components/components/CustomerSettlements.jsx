import React, { useState } from "react";
import {
  CircleDollarSign,
  Clock3,
  Bell,
  Plus,
  ReceiptIcon,
  Wallet,
  ShoppingBag,
  X,
} from "lucide-react";
import RecordSettlementModal from "./RecordSettlementModal";
import RemindSettlementModal from "./Remindsettlementmodal";


// ─── constants ───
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
    return { label: "Unsettled", cls: "text-[var(--color-error)]" };
  if (collected >= total)
    return { label: "Fully Settled", cls: "text-[var(--color-primary)]" };
  return { label: "Partially Settled", cls: " text-[var(--color-secondary)]" };
};

const METHOD_BADGE = {
  Cash:
    "bg-[var(--color-primary)]/10 text-[var(--color-primary)] border border-[var(--color-primary)]/20",

  UPI:
    "bg-[var(--color-secondary)]/10 text-[var(--color-secondary)] border border-[var(--color-secondary)]/20",

  "Bank Transfer":
    "bg-[var(--color-black)]/5 text-[var(--color-black)] border border-[var(--color-border)]",

  Card:
    "bg-[var(--color-muted)] text-[var(--color-black)] border border-[var(--color-border)]",

  Cheque:
    "bg-[var(--color-secondary)]/5 text-[var(--color-secondary)] border border-[var(--color-secondary)]/20",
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
        className={`fixed top-0 right-0 bottom-0 w-[560px] max-w-[96vw] bg-[var(--color-white)] border-l border-[var(--color-border)]
          z-50 flex flex-col transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-start justify-between py-4 border-b border-[var(--color-border)]">
  <div>
    <p className="text-sm font-semibold ">
      Settlement history
    </p>

    <p className="text-xs  mt-0.5">
      {settlements.length} entries ·{" "}
      {fmt(totalCollected)} collected
    </p>
  </div>

  <button
    onClick={onClose}
    className="
      w-8 h-8
      flex items-center justify-center
      rounded-lg
     
     
      transition-colors
      shrink-0
    "
  >
    <X size={16} />
  </button>
</div>
        <div className="flex-1 overflow-y-auto py-4">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-xs border-collapse">
              <thead>
                <tr className="border-b border-[var(--color-border)]">
                  {["#", "Date", "Amount", "Txn ID", "Method", "Balance", "Note"].map(
                    (h) => (
                      <th
                        key={h}
                        className="text-left pb-3 pr-3 font-semibold  whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id} className="border-b border-[var(--color-border)] last:border-0">
                    <td className="py-3 pr-3 ">{row.id}</td>
                    <td className="py-3 pr-3  whitespace-nowrap">
                      {new Date(row.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="py-3 pr-3 font-semibold text-[var(--color-primary)]">
                      {fmt(row.amount)}
                    </td>
                    <td className="py-3 pr-3  max-w-[100px] truncate">
                      {row.transactionId || "—"}
                    </td>
                    <td className="py-3 pr-3">
                     <span
  className={`
    inline-flex items-center justify-center
    px-3 py-1 rounded-full
    text-[10px] font-semibold
    whitespace-nowrap
    ${METHOD_BADGE[row.method] || ""}
  `}
>
  {row.method}
</span>
                    </td>
                    <td
                      className={`py-3 pr-3 font-semibold ${
                        row.balanceAfter <= 0 ? "text-[var(--color-primary)]" : "text-[var(--color-secondary)]"
                      }`}
                    >
                      {row.balanceAfter <= 0 ? "Cleared" : fmt(row.balanceAfter)}
                    </td>
                    <td className="py-3 ">{row.note || "—"}</td>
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

// ─── Toast ───────────────────────────────────────────────────
const Toast = ({ show }) => (
  <div
    className={`fixed bottom-6 right-6 z-[999] flex items-center gap-2 text-[var(--color-primary)]
      rounded-xl py-2.5 text-sm font-semibold transition-all duration-300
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
      <div className="bg-[var(--color-white)] overflow-hidden">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-5 gap-4">
          {/* Left */}
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <div className="flex h-11 w-11 items-center justify-center rounded-[14px] text-[var(--color-primary)]">
              <ReceiptIcon size={23} strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center sm:gap-2 flex-wrap">
                <h2 className="text-[20px]  font-bold text-[var(--color-black)] ">
                  Settlement Summary
                </h2>
                <span
                  className={`text-[10px] sm:text-[11px] font-semibold py-1 sm:ml-2  whitespace-nowrap ${status.cls}`}
                >
                  {status.label}
                </span>
              </div>
              <div className="flex items-center flex-wrap gap-2 mt-1">
                <span className="text-[11px] sm:text-xs text-[var(--color-muted-text)]">
                  Order #
                  <span className="font-semibold text-[var(--color-black)] ml-1">
                    ORD-2026
                  </span>
                </span>
            
                {/* <span className="text-[11px] sm:text-xs text-[var(--color-primary)] ml-2">
                  {settlements.length} entries
                </span> */}
              </div>
            </div>
          </div>

          {/* Right Buttons */}
        
<div
  className="
    w-full lg:w-auto
    flex flex-col lg:flex-row
    gap-3
    shrink-0
    lg:items-center
  "
>
  {/* Top Buttons */}
  <div className="flex items-center gap-3 overflow-x-auto pb-1 lg:pb-0 lg:overflow-visible scrollbar-hide">
    <button
      onClick={() =>
        document
          .getElementById("customer-orders-table")
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          })
      }
      className="
        h-10 sm:h-11
        min-w-max
        px-4
        flex items-center gap-2
        rounded-xl
        border border-[var(--color-border)]
        bg-[var(--color-white)]
       
        text-[var(--color-black)]
       
      "
    >
      <ShoppingBag size={16} />
      <span className="text-[12px] sm:text-[13px] font-medium whitespace-nowrap">
        View Orders
      </span>
    </button>

    <button
      onClick={() => setShowRemind(true)}
      className="
        h-10 sm:h-11
        min-w-max
        px-4
        flex items-center gap-2
        rounded-xl
        border border-[var(--color-border)]
        bg-[var(--color-white)]
     
        text-[var(--color-black)]
      
      "
    >
      <Bell size={16} />
      <span className="text-[12px] sm:text-[13px] font-medium whitespace-nowrap">
        Remind Settlement
      </span>
    </button>
  </div>

  {/* Add Settlement Button */}
  {/* Primary CTA — full width on mobile, auto on desktop */}
            <button
              onClick={() => setShowModal(true)}
              className="
                w-full sm:w-auto
                h-10 sm:h-11
                px-4
                flex items-center justify-center gap-2
                rounded-xl
                bg-[var(--color-primary)]
                text-[var(--color-white)]
                border border-transparent
              "
            >
              <Plus size={16} />
              <span className="text-[12px] sm:text-[13px] font-medium whitespace-nowrap">
                Add Settlement
              </span>
            </button>
</div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-5">
          {/* Order Total */}
          <div className="min-h-[125px] sm:h-[138px] rounded-[20px] sm:rounded-[24px] border border-[var(--color-border)] bg-[var(--color-white)] p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div className="min-w-0">
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.12em] font-semibold text-[var(--color-muted-text)]">
                  Order Total
                </p>
                <h3 className="text-[22px] sm:text-[26px] font-bold text-[var(--color-black)] mt-2 leading-none break-words">
                  {fmt(ORDER_TOTAL)}
                </h3>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[var(--color-muted)] flex items-center justify-center shrink-0">
                <Wallet size={20} className="text-[var(--color-black)]" />
              </div>
            </div>
            <p className="text-[11px] sm:text-[12px] text-[var(--color-muted-text)] font-medium">
              {settlements.length} payments
            </p>
          </div>

          {/* Collected */}
          <div className="min-h-[125px] sm:h-[138px] rounded-[20px] sm:rounded-[24px] border border-[var(--color-border)] bg-[var(--color-white)] p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div className="min-w-0">
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.12em] font-semibold text-[var(--color-primary)]">
                  Collected
                </p>
                <h3 className="text-[22px] sm:text-[26px] font-bold text-[var(--color-primary)] mt-2 leading-none break-words">
                  {fmt(totalCollected)}
                </h3>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[var(--color-muted)] flex items-center justify-center shrink-0">
                <CircleDollarSign size={20} className="text-[var(--color-primary)]" />
              </div>
            </div>
            <p className="text-[11px] sm:text-[12px] text-[var(--color-muted-text)] font-medium">
              Received payment
            </p>
          </div>

          {/* Remaining */}
          <div className="min-h-[125px] sm:h-[138px] rounded-[20px] sm:rounded-[24px] border border-[var(--color-border)] bg-[var(--color-white)] p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div className="min-w-0">
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.12em] font-semibold text-[var(--color-secondary)]">
                  Remaining
                </p>
                <h3 className="text-[22px] sm:text-[26px] font-bold text-[var(--color-secondary)] mt-2 leading-none break-words">
                  {fmt(remaining)}
                </h3>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[var(--color-muted)] flex items-center justify-center shrink-0">
                <Clock3 size={20} className="text-[var(--color-secondary)]" />
              </div>
            </div>
            <p className="text-[11px] sm:text-[12px] text-[var(--color-muted-text)] font-medium">
              Pending collection
            </p>
          </div>
        </div>
      </div>

      {/* Slide Panel */}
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