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
  Upi: "bg-[var(--color-secondary)]/10 text-[var(--color-secondary)] border border-[var(--color-secondary)]/20",
  "Bank transfer":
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
    const raw = s.paymentMethod || "";
    const method = raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase();

    return {
      ...s,
      id: s.settlementId,
      date: s.orderedDate,
      amount: s.amountPaid,
      method,
      balanceAfter: running,
    };
  });

  return (
    <div className="mt-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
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

      {/* ── Desktop table (md+) ── */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-[var(--color-border)]">
        <table className="w-full min-w-[600px] text-xs border-collapse">
          <thead className="bg-[var(--color-gray)]">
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
                  className="py-10 text-center text-sm text-[var(--color-muted-text)]"
                >
                  Loading...
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="py-10 text-center text-sm text-[var(--color-muted-text)]"
                >
                  No settlement history available.
                </td>
              </tr>
            ) : (
              rows.map((row, index) => (
                <tr
                  key={row.id || index}
                  className="border-b border-[var(--color-border)] last:border-0 hover:bg-[var(--color-muted)] transition-colors"
                >
                  <td className="py-3.5 px-4 font-medium text-[var(--color-muted-text)]">
                    {index + 1}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap text-[13px]">
                    {row.date ? fmtDate(row.date) : "—"}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-[13px] text-[var(--color-primary)]">
                    {fmt(row.amount)}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                        METHOD_BADGE[row.method] ||
                        "bg-[var(--color-muted)] text-[var(--color-black)] border border-[var(--color-border)]"
                      }`}
                    >
                      {row.method || "—"}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    {row.transactionId ? (
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded-lg bg-[var(--color-muted)]">
                        {row.transactionId}
                      </span>
                    ) : (
                      <Minus
                        size={14}
                        strokeWidth={2.5}
                        className="text-[var(--color-muted-text)]"
                      />
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    {row.balanceAfter <= 0 ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold text-[var(--color-primary)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
                        Cleared
                      </span>
                    ) : (
                      <span className="font-semibold text-[13px] text-[var(--color-secondary)]">
                        {fmt(row.balanceAfter)}
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 max-w-[180px]">
                    {row.note ? (
                      <p
                        className="text-[12px] text-[var(--color-black)] leading-relaxed line-clamp-2"
                        title={row.note}
                      >
                        {row.note}
                      </p>
                    ) : (
                      <Minus
                        size={14}
                        strokeWidth={2.5}
                        className="text-[var(--color-muted-text)]"
                      />
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ── Mobile cards (below md) ── */}
      <div className="md:hidden space-y-3">
        {isLoading ? (
          <p className="text-center text-sm text-[var(--color-muted-text)] py-8">
            Loading...
          </p>
        ) : rows.length === 0 ? (
          <p className="text-center text-sm text-[var(--color-muted-text)] py-8">
            No settlement history available.
          </p>
        ) : (
          rows.map((row, index) => (
            <div
              key={row.id || index}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-white)] p-4 space-y-3"
            >
              {/* Row 1: index + date + balance */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[var(--color-muted)] flex items-center justify-center text-[10px] font-bold text-[var(--color-muted-text)]">
                    {index + 1}
                  </span>
                  <span className="text-[12px] text-[var(--color-muted-text)]">
                    {row.date ? fmtDate(row.date) : "—"}
                  </span>
                </div>
                {row.balanceAfter <= 0 ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold text-[var(--color-primary)] bg-[var(--color-primary)]/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
                    Cleared
                  </span>
                ) : (
                  <span className="text-[12px] font-semibold text-[var(--color-secondary)]">
                    Bal: {fmt(row.balanceAfter)}
                  </span>
                )}
              </div>

              {/* Row 2: amount + method */}
              <div className="flex items-center justify-between">
                <span className="text-[20px] font-bold text-[var(--color-primary)]">
                  {fmt(row.amount)}
                </span>
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                    METHOD_BADGE[row.method] ||
                    "bg-[var(--color-muted)] text-[var(--color-black)] border border-[var(--color-border)]"
                  }`}
                >
                  {row.method || "—"}
                </span>
              </div>

              {/* Transaction ID */}
              {row.transactionId && (
                <div className="flex items-center gap-2 rounded-xl bg-[var(--color-muted)] px-3 py-2">
                  <span className="text-[11px] text-[var(--color-muted-text)] shrink-0">
                    Txn ID:
                  </span>
                  <span className="font-mono text-[11px] text-[var(--color-black)] truncate">
                    {row.transactionId}
                  </span>
                </div>
              )}

              {/* Note — full readable text, no truncation on mobile card */}
              {row.note && (
                <div className="rounded-xl bg-[var(--color-muted)] border border-[var(--color-border)] px-3 py-2.5">
                  <p className="text-[11px] font-medium text-[var(--color-muted-text)] uppercase tracking-wider mb-1">
                    Note
                  </p>
                  <p className="text-[13px] text-[var(--color-black)] leading-relaxed">
                    {row.note}
                  </p>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SettlementHistory;
