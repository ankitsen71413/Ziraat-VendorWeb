import React, { useState } from "react";

// ── Static seed data (replace with API later) ──
const ORDER_TOTAL = 12690;

const initialSettlements = [
  {
    id: "S-001",
    date: "2026-05-01",
    amount: 5000,
    method: "Cash",
    note: "First advance payment",
  },
  {
    id: "S-002",
    date: "2026-05-04",
    amount: 3000,
    method: "UPI",
    note: "Second instalment",
  },
  {
    id: "S-003",
    date: "2026-05-06",
    amount: 1500,
    method: "Bank Transfer",
    note: "",
  },
];

const PAYMENT_METHODS = ["Cash", "UPI", "Bank Transfer", "Card", "Cheque"];

const fmt = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

const getStatus = (collected, total) => {
  if (collected <= 0)
    return { label: "Unsettled", cls: "bg-red-100 text-red-600" };
  if (collected >= total)
    return { label: "Fully Settled", cls: "bg-green-100 text-green-700" };
  return { label: "Partially Settled", cls: "bg-orange-100 text-[#c7611f]" };
};

// ── Sub-components ──
const StatCard = ({ label, value, sub, borderCls, valCls }) => (
  <div
    className={`bg-white rounded-2xl p-[14px] shadow-sm border-t-[3px] ${borderCls}`}
  >
    <div className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-1">
      {label}
    </div>
    <div className={`text-[19px] font-bold leading-tight ${valCls}`}>
      {value}
    </div>
    {sub && <div className="text-[10px] text-gray-400 mt-1">{sub}</div>}
  </div>
);

const SectionLabel = ({ title }) => (
  <div className="flex items-center gap-2 mb-2.5">
    <span className="text-[11.5px] font-bold text-[#2d6b06] uppercase tracking-widest">
      {title}
    </span>
    <div className="flex-1 h-[1.5px] bg-gradient-to-r from-[#d1e8c7] to-transparent" />
  </div>
);

const methodBadgeColor = (m) => {
  const map = {
    Cash: "bg-green-50 text-green-700",
    UPI: "bg-blue-50 text-blue-700",
    "Bank Transfer": "bg-purple-50 text-purple-700",
    Card: "bg-teal-50 text-teal-700",
    Cheque: "bg-yellow-50 text-yellow-700",
  };
  return map[m] || "bg-gray-100 text-gray-600";
};

// ── Main Component ──
const CustomerSettlements = () => {
  const [settlements, setSettlements] = useState(initialSettlements);
  const [form, setForm] = useState({
    amount: "",
    method: "Cash",
    date: new Date().toISOString().split("T")[0],
    note: "",
  });
  const [error, setError] = useState("");

  const totalCollected = settlements.reduce((s, e) => s + e.amount, 0);
  const remaining = Math.max(0, ORDER_TOTAL - totalCollected);
  const refunded = 0; // wire to API later
  const pct = Math.min(100, Math.round((totalCollected / ORDER_TOTAL) * 100));
  const status = getStatus(totalCollected, ORDER_TOTAL);

  // Running balance per row
  let running = ORDER_TOTAL;
  const rows = settlements.map((s) => {
    running -= s.amount;
    return { ...s, balanceAfter: running };
  });

  const handleAdd = () => {
    const amt = parseFloat(form.amount);
    if (!amt || amt <= 0) return setError("Enter a valid amount.");
    if (amt > remaining)
      return setError(`Amount exceeds remaining balance of ${fmt(remaining)}.`);
    setError("");
    const newEntry = {
      id: `S-${String(settlements.length + 1).padStart(3, "0")}`,
      date: form.date,
      amount: amt,
      method: form.method,
      note: form.note,
    };
    setSettlements((prev) => [...prev, newEntry]);
    setForm({
      amount: "",
      method: "Cash",
      date: new Date().toISOString().split("T")[0],
      note: "",
    });
  };

  return (
    <div className="mt-4 pb-10" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <SectionLabel title="Settlements" />

      {/* Status chip */}
      <div className="mb-3">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold ${status.cls}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current" />
          {status.label}
        </span>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-2.5 mb-3">
        <StatCard
          label="Order Total"
          value={fmt(ORDER_TOTAL)}
          sub={`${settlements.length} orders`}
          borderCls="border-blue-400"
          valCls="text-blue-600"
        />
        <StatCard
          label="Total Collected"
          value={fmt(totalCollected)}
          sub={`${settlements.length} settlements`}
          borderCls="border-green-400"
          valCls="text-green-600"
        />
        <StatCard
          label="Remaining"
          value={fmt(remaining)}
          sub="outstanding"
          borderCls="border-[#c7611f]"
          valCls="text-[#c7611f]"
        />
        <StatCard
          label="Refunded"
          value={fmt(refunded)}
          sub="0 refunds"
          borderCls="border-red-400"
          valCls="text-red-500"
        />
      </div>

      {/* Progress bar */}
      <div className="bg-white rounded-2xl p-4 shadow-sm mb-3">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[12px] font-semibold text-gray-700">
            Collection Progress
          </span>
          <span className="text-[12px] font-bold text-[#2d6b06]">{pct}%</span>
        </div>
        <div className="w-full h-[10px] bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#2d6b06] to-[#4a9e0e] transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-[10px] text-gray-400">
            {fmt(totalCollected)} collected
          </span>
          <span className="text-[10px] text-gray-400">
            {fmt(remaining)} remaining
          </span>
        </div>
      </div>

      {/* Add Settlement Form */}
      <div className="bg-white rounded-2xl p-4 shadow-sm mb-3">
        <div className="text-[12px] font-bold text-gray-700 mb-3">
          + Record New Settlement
        </div>

        <div className="flex gap-2 mb-2">
          <div className="flex-1 flex flex-col gap-1">
            <label className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
              Amount (₹)
            </label>
            <input
              type="number"
              placeholder="0.00"
              value={form.amount}
              onChange={(e) =>
                setForm((p) => ({ ...p, amount: e.target.value }))
              }
              className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12.5px] text-gray-700 outline-none focus:border-[#2d6b06] font-medium"
            />
          </div>
          <div className="flex-1 flex flex-col gap-1">
            <label className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
              Method
            </label>
            <select
              value={form.method}
              onChange={(e) =>
                setForm((p) => ({ ...p, method: e.target.value }))
              }
              className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12.5px] text-gray-700 outline-none focus:border-[#2d6b06]"
            >
              {PAYMENT_METHODS.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-2 mb-3">
          <div className="flex-1 flex flex-col gap-1">
            <label className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
              Date
            </label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
              className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12.5px] text-gray-700 outline-none focus:border-[#2d6b06]"
            />
          </div>
          <div className="flex-1 flex flex-col gap-1">
            <label className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
              Note (optional)
            </label>
            <input
              type="text"
              placeholder="e.g. partial advance"
              value={form.note}
              onChange={(e) => setForm((p) => ({ ...p, note: e.target.value }))}
              className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[12.5px] text-gray-700 outline-none focus:border-[#2d6b06]"
            />
          </div>
        </div>

        {error && (
          <p className="text-[11px] text-red-500 font-medium mb-2">{error}</p>
        )}

        <button
          onClick={handleAdd}
          className="w-full py-3 bg-[#2d6b06] text-white text-[13px] font-semibold rounded-xl hover:bg-[#245805] transition-colors"
        >
          Record Settlement
        </button>
      </div>

      {/* History Table */}
      <SectionLabel title="Settlement History" />
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <span className="text-[12.5px] font-bold text-gray-700">
            All Entries
          </span>
          <span className="text-[11px] text-gray-400">
            {settlements.length} entries
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full" style={{ minWidth: 520 }}>
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {[
                  "#",
                  "Date",
                  "Amount Paid",
                  "Method",
                  "Balance After",
                  "Note",
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-2.5 text-[10px] font-bold text-gray-400 uppercase tracking-wider whitespace-nowrap"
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
                  className="border-b border-gray-50 last:border-b-0 hover:bg-[#fafff8] transition-colors"
                >
                  <td className="px-4 py-3 text-[12px] font-bold text-[#2d6b06]">
                    {row.id}
                  </td>
                  <td className="px-4 py-3 text-[12.5px] text-gray-600 whitespace-nowrap">
                    {new Date(row.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-3 text-[13px] font-bold text-green-600">
                    {fmt(row.amount)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${methodBadgeColor(row.method)}`}
                    >
                      {row.method}
                    </span>
                  </td>
                  <td
                    className={`px-4 py-3 text-[13px] font-bold ${row.balanceAfter <= 0 ? "text-green-600" : "text-[#c7611f]"}`}
                  >
                    {row.balanceAfter <= 0
                      ? "Cleared ✓"
                      : fmt(row.balanceAfter)}
                  </td>
                  <td className="px-4 py-3 text-[11.5px] text-gray-400 max-w-[120px] truncate">
                    {row.note || "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CustomerSettlements;
