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

const fmt = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

const getStatus = (collected, total) => {
  if (collected <= 0)
    return { label: "Unsettled", cls: "text-[var(--color-error)]" };
  if (collected >= total)
    return { label: "Fully Settled", cls: "text-[var(--color-primary)]" };
  return { label: "Partially Settled", cls: "text-[var(--color-secondary)]" };
};

const METHOD_BADGE = {
  Cash: "bg-[var(--color-primary)]/10 text-[var(--color-primary)] border border-[var(--color-primary)]/20",
  UPI: "bg-[var(--color-secondary)]/10 text-[var(--color-secondary)] border border-[var(--color-secondary)]/20",
  "Bank Transfer":
    "bg-[var(--color-black)]/5 text-[var(--color-black)] border border-[var(--color-border)]",
  Card: "bg-[var(--color-muted)] text-[var(--color-black)] border border-[var(--color-border)]",
  Cheque:
    "bg-[var(--color-secondary)]/5 text-[var(--color-secondary)] border border-[var(--color-secondary)]/20",
};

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

const CustomerSettlements = ({
  onSendReminder,
  onAddSettlement,
  totalAmount = 0,
  remainingAmount = 0,
  settlements = [],
  isLoading = false,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [showRemind, setShowRemind] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const totalCollected = totalAmount - remainingAmount;
  const status = getStatus(totalCollected, totalAmount);

  const handleAddSettlement = (entry) => {
    onAddSettlement?.(entry);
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
                <h2 className="text-[20px] font-bold text-[var(--color-black)]">
                  Settlement Summary
                </h2>
                <span
                  className={`text-[10px] sm:text-[11px] font-semibold py-1 sm:ml-2 whitespace-nowrap ${status.cls}`}
                >
                  {status.label}
                </span>
              </div>
              <div className="flex items-center flex-wrap gap-2 mt-1">
                <span className="text-[11px] sm:text-xs text-[var(--color-muted-text)]">
                  {settlements.length} entries
                </span>
              </div>
            </div>
          </div>

          {/* Right Buttons */}
          <div className="w-full lg:w-auto flex flex-col lg:flex-row gap-3 shrink-0 lg:items-center">
            <div className="flex items-center gap-3 overflow-x-auto pb-1 lg:pb-0 lg:overflow-visible scrollbar-hide">
              <button
                onClick={() =>
                  document
                    .getElementById("customer-orders-table")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                className="h-10 sm:h-11 min-w-max px-4 flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-black)]"
              >
                <ShoppingBag size={16} />
                <span className="text-[12px] sm:text-[13px] font-medium whitespace-nowrap">
                  View Orders
                </span>
              </button>

              <button
                onClick={() => setShowRemind(true)}
                className="h-10 sm:h-11 min-w-max px-4 flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-black)]"
              >
                <Bell size={16} />
                <span className="text-[12px] sm:text-[13px] font-medium whitespace-nowrap">
                  Remind Settlement
                </span>
              </button>
            </div>

            <button
              onClick={() => setShowModal(true)}
              className="w-full sm:w-auto h-10 sm:h-11 px-4 flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] text-[var(--color-white)] border border-transparent"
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
                  {fmt(totalAmount)}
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
                <CircleDollarSign
                  size={20}
                  className="text-[var(--color-primary)]"
                />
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
                  {fmt(remainingAmount)}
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

      {/* Record Settlement Modal */}
      <RecordSettlementModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleAddSettlement}
        remaining={Number(remainingAmount) || 0}
      />

      {/* Remind Settlement Modal */}
      <RemindSettlementModal
        open={showRemind}
        onClose={() => setShowRemind(false)}
        remaining={remainingAmount}
        onSendReminder={handleReminder}
      />

      {/* Toast */}
      <Toast show={showToast} />
    </div>
  );
};

export default CustomerSettlements;
