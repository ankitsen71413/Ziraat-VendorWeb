import React from "react";
import { TrendingUp } from "lucide-react";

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

const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const METHOD_BADGE = {
  Cash: "bg-green-50  text-green-800",
  UPI: "bg-blue-50   text-blue-800",
  "Bank Transfer": "bg-purple-50 text-purple-800",
  Card: "bg-teal-50   text-teal-800",
  Cheque: "bg-orange-50 text-orange-800",
};

// ─── Main ────────────────────────────────────────────────────
const SettlementHistory = ({
  settlements = initialSettlements,
  orderTotal = ORDER_TOTAL,
}) => {
  let running = orderTotal;
  const rows = settlements.map((s) => {
    running -= s.amount;
    return { ...s, balanceAfter: running };
  });

  return (
    <div
      id="customer-history-table"
      className="mt-4"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <div className="border border-[var(--color-border)] rounded-[28px] bg-[var(--color-white)] shadow-sm p-5">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-2xl bg-[var(--color-secondary)] flex items-center justify-center text-white shadow-sm shrink-0">
            <TrendingUp size={20} strokeWidth={2} />
          </div>
          <div>
            <h2 className="text-[17px] font-semibold text-[var(--color-black)] tracking-tight">
              Settlement History
            </h2>
            <p className="text-xs text-[var(--color-muted-text)] mt-0.5">
              {settlements.length} entries · Order #ORD-2026
            </p>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-2xl border border-[var(--color-border)]">
          <table className="w-full min-w-[540px] text-xs border-collapse">
            <thead className="bg-gray-50">
              <tr className="border-b border-[var(--color-border)]">
                {[
                  "#",
                  "Date",
                  "Amount",
                  "Method",
                  "Txn ID",
                  "Balance",
                  "Note",
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left py-3 px-4 text-[11px] font-semibold text-gray-400 whitespace-nowrap"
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
                  className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60 transition-colors"
                >
                  {/* # */}
                  <td className="py-3.5 px-4 text-gray-400 font-medium">
                    {row.id}
                  </td>

                  {/* Date */}
                  <td className="py-3.5 px-4 text-gray-700 whitespace-nowrap">
                    {fmtDate(row.date)}
                  </td>

                  {/* Amount */}
                  <td className="py-3.5 px-4 font-bold text-[var(--color-primary)]">
                    {fmt(row.amount)}
                  </td>

                  {/* Method */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${METHOD_BADGE[row.method] || "bg-gray-50 text-gray-600"}`}
                    >
                      {row.method}
                    </span>
                  </td>

                  {/* Txn ID */}
                  <td className="py-3.5 px-4">
                    {row.transactionId ? (
                      <span className="font-mono text-[11px] text-gray-600 bg-gray-100 px-2 py-0.5 rounded-lg">
                        {row.transactionId}
                      </span>
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>

                  {/* Balance */}
                  <td className="py-3.5 px-4">
                    {row.balanceAfter <= 0 ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-green-50 text-green-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        Cleared
                      </span>
                    ) : (
                      <span className="font-semibold text-amber-700">
                        {fmt(row.balanceAfter)}
                      </span>
                    )}
                  </td>

                  {/* Note */}
                  <td className="py-3.5 px-4 text-gray-400 max-w-[160px]">
                    {row.note ? (
                      <span className="truncate block" title={row.note}>
                        {row.note}
                      </span>
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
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

export default SettlementHistory;
