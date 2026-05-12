import React, { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import FormNumberInput from "@/components/shared/custom-inputs/FormPhoneInput";
import { CircleDollarSign,  Clock3, History, Plus,ReceiptIcon, RotateCcw, Wallet,  } from "lucide-react";
import RecordSettlementModal from "./RecordSettlementModal";

// ─── constants ───────────────────────────────────────────────
const ORDER_TOTAL = 12690;

const initialSettlements = [
  { id: "S-001", date: "2026-05-01", amount: 5000, method: "Cash",         transactionId: "",            note: "First advance payment" },
  { id: "S-002", date: "2026-05-04", amount: 3000, method: "UPI",          transactionId: "UPI45896321", note: "Second instalment"      },
  { id: "S-003", date: "2026-05-06", amount: 1500, method: "Bank Transfer", transactionId: "BNK78451236", note: ""                       },
];

const PAYMENT_METHODS = ["Cash", "UPI", "Bank Transfer", "Card", "Cheque"];

const fmt   = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

const getStatus = (collected, total) => {
  if (collected <= 0)          return { label: "Unsettled",         cls: "bg-red-50 text-red-700"    };
  if (collected >= total)      return { label: "Fully Settled",     cls: "bg-green-50 text-green-800" };
  return                              { label: "Partially Settled", cls: "bg-amber-50 text-amber-800" };
};

const METHOD_BADGE = {
  Cash:            "bg-green-50  text-green-800",
  UPI:             "bg-blue-50   text-blue-800",
  "Bank Transfer": "bg-purple-50 text-purple-800",
  Card:            "bg-teal-50   text-teal-800",
  Cheque:          "bg-orange-50 text-orange-800",
};

// ─── StatCard ────────────────────────────────────────────────
const StatCard = ({ dot, label, value, sub, valueClass }) => (
  <div className="bg-gray-50 rounded-lg px-4 py-3">
    <div className="flex items-center gap-1.5 mb-1.5">
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dot}`} />
      <span className="text-[11px] text-gray-500 font-medium">{label}</span>
    </div>
    <div className={`text-[17px] font-semibold leading-none ${valueClass}`}>{value}</div>
    {sub && <div className="text-[10px] text-gray-400 mt-1">{sub}</div>}
  </div>
);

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
      {/* backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/30 z-40 transition-opacity duration-200 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* drawer */}
      <div
        style={{ fontFamily: "'Poppins', sans-serif" }}
        className={`fixed top-0 right-0 bottom-0 w-[560px] max-w-[96vw] bg-white border-l border-gray-200
          z-50 flex flex-col transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* header */}
        <div className="flex items-start justify-between px-5 py-4 border-b border-gray-200">
          <div>
            <p className="text-sm font-semibold text-gray-800">Settlement history</p>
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

        {/* body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-xs border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  {["#", "Date", "Amount", "Txn ID", "Method", "Balance", "Note"].map((h) => (
                    <th key={h} className="text-left pb-3 pr-3 font-semibold text-gray-400 whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id} className="border-b border-gray-100 last:border-0">
                    <td className="py-3 pr-3 text-gray-400">{row.id}</td>
                    <td className="py-3 pr-3 text-gray-700 whitespace-nowrap">
                      {new Date(row.date).toLocaleDateString("en-IN", {
                        day: "numeric", month: "short", year: "numeric",
                      })}
                    </td>
                    <td className="py-3 pr-3 font-semibold text-green-700">{fmt(row.amount)}</td>
                    <td className="py-3 pr-3 text-gray-400 max-w-[100px] truncate">
                      {row.transactionId || "—"}
                    </td>
                    <td className="py-3 pr-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${METHOD_BADGE[row.method] || ""}`}>
                        {row.method}
                      </span>
                    </td>
                    <td className={`py-3 pr-3 font-semibold ${row.balanceAfter <= 0 ? "text-green-700" : "text-amber-700"}`}>
                      {row.balanceAfter <= 0 ? "Cleared" : fmt(row.balanceAfter)}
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



// ─── Toast ───────────────────────────────────────────────────
const Toast = ({ show }) => (
  <div
    className={`fixed bottom-6 right-6 z-[999] flex items-center gap-2 bg-green-50 text-[var(--color-primary)]
      rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300
      ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"}`}
  >
    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
    Settlement recorded
  </div>
);

// ─── Main ────────────────────────────────────────────────────
const CustomerSettlements = () => {
  const [settlements, setSettlements] = useState(initialSettlements);
  const [showPanel,   setShowPanel]   = useState(false);
  const [showModal,   setShowModal]   = useState(false);
  const [showToast,   setShowToast]   = useState(false);

  const totalCollected = settlements.reduce((s, e) => s + e.amount, 0);
  const remaining      = Math.max(0, ORDER_TOTAL - totalCollected);
  const pct            = Math.min(100, Math.round((totalCollected / ORDER_TOTAL) * 100));
  const status         = getStatus(totalCollected, ORDER_TOTAL);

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

 
  return (
  <div
    className="mt-4"
    style={{ fontFamily: "'Poppins', sans-serif" }}
  >
    {/* ── Summary Card ── */}
    <div
      className="
        border border-[var(--color-border)]
        rounded-[28px]
        bg-[var(--color-white)]
        shadow-sm
        p-5
      "
    >
      {/* Header Row */}
      <div className="flex items-center justify-between mb-5 gap-4">

        {/* left section */}
        <div className="flex items-center gap-3 min-w-0">

          <div
            className="
              w-11 h-11 rounded-2xl
              bg-[var(--color-secondary)]
              flex items-center justify-center
              text-[var(--color-white)]
              shadow-sm shrink-0
            "
          >
            <ReceiptIcon size={20} strokeWidth={2} />
          </div>

          <div>
            <div className="flex items-center gap-2 flex-wrap">

              <h2 className="text-[17px] font-semibold text-[var(--color-black)] tracking-tight">
                Settlement Summary
              </h2>

              <span
                className={`
                  text-[11px]
                  font-semibold
                  px-3 py-1
                  rounded-full
                  border border-[var(--color-border)]
                  whitespace-nowrap
                  ${status.cls}
                `}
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

        {/* right buttons */}
        <div className="flex items-center gap-2 shrink-0">

          {/* History */}
          <button
            onClick={() => {
              document
                .getElementById("customer-history-table")
                ?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
            }}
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
            <History size={16} />
            <span className="text-[13px] font-medium">
              History
            </span>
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
            <span className="text-[13px] font-medium">
              Add Settlement
            </span>
          </button>

        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-5">

        {/* Order Total */}
        <div
          className="
            h-[138px]
            rounded-[24px]
            border border-[var(--color-border)]
            bg-[var(--color-white)]
            p-5
            flex flex-col justify-between
          "
        >
          <div className="flex items-start justify-between">

            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[var(--color-muted-text)]">
                Order Total
              </p>

              <h3 className="text-[26px] font-bold text-[var(--color-black)] mt-2 leading-none">
                {fmt(ORDER_TOTAL)}
              </h3>
            </div>

            <div
              className="
                w-12 h-12 rounded-2xl
                bg-[var(--color-muted)]
                flex items-center justify-center
                shrink-0
              "
            >
              <Wallet
                size={21}
                className="text-[var(--color-black)]"
              />
            </div>
          </div>

          <p className="text-[12px] text-[var(--color-muted-text)] font-medium">
            {settlements.length} payments
          </p>
        </div>

        {/* Collected */}
        <div
          className="
            h-[138px]
            rounded-[24px]
            border border-[var(--color-border)]
            bg-[var(--color-white)]
            p-5
            flex flex-col justify-between
          "
        >
          <div className="flex items-start justify-between">

            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[var(--color-primary)]">
                Collected
              </p>

              <h3 className="text-[26px] font-bold text-[var(--color-primary)] mt-2 leading-none">
                {fmt(totalCollected)}
              </h3>
            </div>

            <div
              className="
                w-12 h-12 rounded-2xl
                bg-[var(--color-muted)]
                flex items-center justify-center
                shrink-0
              "
            >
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
        <div
          className="
            h-[138px]
            rounded-[24px]
            border border-[var(--color-border)]
            bg-[var(--color-white)]
            p-5
            flex flex-col justify-between
          "
        >
          <div className="flex items-start justify-between">

            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[var(--color-secondary)]">
                Remaining
              </p>

              <h3 className="text-[26px] font-bold text-[var(--color-secondary)] mt-2 leading-none">
                {fmt(remaining)}
              </h3>
            </div>

            <div
              className="
                w-12 h-12 rounded-2xl
                bg-[var(--color-muted)]
                flex items-center justify-center
                shrink-0
              "
            >
              <Clock3
                size={21}
                className="text-[var(--color-secondary)]"
              />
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

   <RecordSettlementModal
  open={showModal}
  onClose={() => setShowModal(false)}
  onSubmit={handleAddSettlement}
  remaining={remaining}
/>

    {/* Toast */}
    <Toast show={showToast} />
  </div>
);

};

export default CustomerSettlements;