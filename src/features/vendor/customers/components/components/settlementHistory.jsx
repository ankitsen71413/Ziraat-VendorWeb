import React from "react";
import { Minus, TrendingUp } from "lucide-react";

const fmt = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const METHOD_BADGE = {
  Cash: "bg-[var(--color-primary)]/10 text-[var(--color-primary)] border border-[var(--color-primary)]/20",
  UPI: "bg-[var(--color-secondary)]/10 text-[var(--color-secondary)] border border-[var(--color-secondary)]/20",
  "Bank Transfer":
    "bg-[var(--color-black)]/5 text-[var(--color-black)] border border-[var(--color-border)]",
  Card: "bg-[var(--color-muted)] text-[var(--color-black)] border border-[var(--color-border)]",
  Cheque:
    "bg-[var(--color-secondary)]/5 text-[var(--color-secondary)] border border-[var(--color-secondary)]/20",
};

const SettlementHistory = ({
  settlements = [],
  orderTotal = 0,
  isLoading = false,
}) => {
  let running = orderTotal;
  const rows = settlements.map((s) => {
    running -= Number(s.amountPaid || 0);

    return {
      ...s,
      id: s.settlementId,
      date: s.orderedDate,
      amount: s.amountPaid,
      method:
        s.paymentMethod?.charAt(0).toUpperCase() +
          s.paymentMethod?.slice(1).toLowerCase() || "—",
      balanceAfter: running,
    };
  });

  return (
    <div
      id="customer-history-table"
      className="mt-4"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <div className="bg-[var(--color-white)]">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-[14px] text-[var(--color-primary)]">
            <TrendingUp size={23} strokeWidth={2} />
          </div>
          <div>
            <h2 className="text-[20px] font-bold text-[var(--color-black)]">
              Settlement History
            </h2>
            <p className="text-xs text-[var(--color-muted-text)] mt-0.5">
              {settlements.length} entries
            </p>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-2xl border border-[var(--color-border)]">
          <table className="w-full min-w-[540px] text-xs border-collapse">
            <thead className="bg-[var(--color-gray)] font-semibold text-[var(--color-black)]">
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
                    className="text-left py-3 px-4 text-[10.5px] font-bold text-[var(--color-black)] whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-8 text-center text-sm text-[var(--color-muted-text)]"
                  >
                    Loading...
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-8 text-center text-sm text-[var(--color-muted-text)]"
                  >
                    No settlement history available.
                  </td>
                </tr>
              ) : (
                rows.map((row, index) => (
                  <tr
                    key={row.id || index}
                    className="border-b border-[var(--color-border)] last:border-0 transition-colors"
                  >
                    <td className="py-3.5 px-4 font-medium">{index + 1}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {row.date ? fmtDate(row.date) : "—"}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[var(--color-primary)]">
                      {fmt(row.amount)}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${METHOD_BADGE[row.method] || ""}`}
                      >
                        {row.method || "—"}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      {row.transactionId ? (
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded-lg">
                          {row.transactionId}
                        </span>
                      ) : (
                        <span className="text-[var(--color-muted-text)] inline-flex items-center">
                          <Minus size={14} strokeWidth={2.5} />
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      {row.balanceAfter <= 0 ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold text-[var(--color-primary)]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
                          Cleared
                        </span>
                      ) : (
                        <span className="font-semibold text-[var(--color-secondary)]">
                          {fmt(row.balanceAfter)}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 max-w-[160px]">
                      {row.note ? (
                        <span className="truncate block" title={row.note}>
                          {row.note}
                        </span>
                      ) : (
                        <span className="text-[var(--color-muted-text)] inline-flex items-center">
                          <Minus size={14} strokeWidth={2.5} />
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SettlementHistory;
