import React from "react";

const paymentConfig = {
  UPI: { icon: "📲", bg: "bg-teal-50", bar: "bg-teal-400" },
  Card: { icon: "💳", bg: "bg-blue-50", bar: "bg-blue-500" },
  COD: { icon: "🏠", bg: "bg-orange-50", bar: "bg-[#c7611f]" },
  Wallet: { icon: "👛", bg: "bg-purple-50", bar: "bg-purple-400" },
  Credit: { icon: "🏦", bg: "bg-indigo-50", bar: "bg-indigo-400" },
};

const parseAmount = (str) => Number(str.replace(/[₹,]/g, ""));
const formatAmount = (n) => `₹${n.toLocaleString("en-IN")}`;

const StatCard = ({
  label,
  value,
  valueColor = "text-gray-900",
  borderColor = "border-gray-200",
}) => (
  <div
    className={`bg-white rounded-2xl p-3.5 shadow-sm flex-1 border-t-[3px] ${borderColor}`}
  >
    <div className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-1.5">
      {label}
    </div>
    <div className={`text-[18px] font-bold ${valueColor} leading-tight`}>
      {value}
    </div>
  </div>
);

const OrdersSummary = ({ orders = [] }) => {
  const totalRevenue = orders.reduce((s, o) => s + parseAmount(o.amount), 0);
  const deliveredCount = orders.filter((o) => o.status === "Delivered").length;
  const shippedCount = orders.filter((o) => o.status === "Shipped").length;
  const cancelledCount = orders.filter((o) => o.status === "Cancelled").length;
  const pendingCount = orders.filter((o) => o.status === "Pending").length;

  const paymentMap = orders.reduce((acc, o) => {
    if (!acc[o.payment]) acc[o.payment] = { count: 0, total: 0 };
    acc[o.payment].count += 1;
    acc[o.payment].total += parseAmount(o.amount);
    return acc;
  }, {});

  const paymentEntries = Object.entries(paymentMap).sort(
    (a, b) => b[1].total - a[1].total,
  );

  return (
    <div className="mt-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* ── Top 4 stat cards ── */}
      <div className="flex gap-2 mb-3">
        <StatCard
          label="Total Orders"
          value={orders.length}
          valueColor="text-gray-900"
          borderColor="border-[#2d6b06]"
        />
        <StatCard
          label="Revenue"
          value={formatAmount(totalRevenue)}
          valueColor="text-[#2d6b06]"
          borderColor="border-[#2d6b06]"
        />
        <StatCard
          label="Delivered"
          value={deliveredCount}
          valueColor="text-green-600"
          borderColor="border-green-400"
        />
        <StatCard
          label="Cancelled"
          value={cancelledCount}
          valueColor="text-red-500"
          borderColor="border-red-400"
        />
        <StatCard
          label="Shipped"
          value={shippedCount}
          valueColor="text-blue-500"
          borderColor="border-blue-400"
        />
        <StatCard
          label="Pending"
          value={pendingCount}
          valueColor="text-yellow-500"
          borderColor="border-yellow-400"
        />
      </div>

      {/* ── Payment Method Breakdown ── */}
      <div className="flex items-center gap-2 mb-2.5">
        <span className="text-[11.5px] font-bold text-[#2d6b06] uppercase tracking-widest">
          Orders Summary
        </span>
        <div className="flex-1 h-[1.5px] bg-gradient-to-r from-[#d1e8c7] to-transparent" />
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm mb-2.5">
        <div className="text-[12px] font-bold text-gray-700 mb-4">
          💳 Payment Method Breakdown
        </div>

        {paymentEntries.map(([method, { count, total }]) => {
          const cfg = paymentConfig[method] || {
            icon: "💵",
            bg: "bg-gray-50",
            bar: "bg-gray-400",
          };
          const pct =
            totalRevenue > 0 ? Math.round((total / totalRevenue) * 100) : 0;

          return (
            <div
              key={method}
              className="flex items-center gap-3 mb-3 last:mb-0"
            >
              <div
                className={`w-9 h-9 rounded-[10px] ${cfg.bg} flex items-center justify-center text-base flex-shrink-0`}
              >
                {cfg.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-0.5">
                  <span className="text-[12.5px] font-semibold text-gray-700">
                    {method}
                  </span>
                  <span className="text-[10.5px] text-gray-400">
                    {count} order{count > 1 ? "s" : ""}
                  </span>
                </div>
                <div className="w-full h-[5px] bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${cfg.bar}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
              <div className="text-[13px] font-bold text-gray-900 flex-shrink-0 ml-2">
                {formatAmount(total)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrdersSummary;
