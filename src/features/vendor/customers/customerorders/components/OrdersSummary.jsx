import React from "react";
import {
  Smartphone,
  CreditCard,
  Home,
  Wallet,
  Landmark,
  IndianRupee,
} from "lucide-react";

const paymentConfig = {
  UPI: {
    icon: Smartphone,
  },

  Card: {
    icon: CreditCard,
  },

  COD: {
    icon: Home,
  },

  Wallet: {
    icon: Wallet,
  },

  Credit: {
    icon: Landmark,
  },

  CreditNote: {
    icon: Landmark,
  },
};

const parseAmount = (str) => Number(str.replace(/[₹,]/g, ""));

const formatAmount = (n) => `₹${n.toLocaleString("en-IN")}`;

const StatCard = ({
  label,
  value,
  valueColor = "text-gray-900",
}) => (
  <div className="border border-gray-200 rounded-lg p-4 bg-white">
    <div className="text-xs text-gray-500 font-medium mb-1">
      {label}
    </div>

    <div className={`text-lg font-semibold ${valueColor}`}>
      {value}
    </div>
  </div>
);

const OrdersSummary = ({ orders = [] }) => {
  const totalRevenue = orders.reduce(
    (s, o) => s + parseAmount(o.amount),
    0,
  );

  const deliveredCount = orders.filter(
    (o) => o.status === "Delivered",
  ).length;

  const shippedCount = orders.filter(
    (o) => o.status === "Shipped",
  ).length;

  const cancelledCount = orders.filter(
    (o) => o.status === "Cancelled",
  ).length;

  const pendingCount = orders.filter(
    (o) => o.status === "Pending",
  ).length;

  const paymentMap = orders.reduce((acc, o) => {
    if (!acc[o.payment]) {
      acc[o.payment] = { count: 0, total: 0 };
    }

    acc[o.payment].count += 1;
    acc[o.payment].total += parseAmount(o.amount);

    return acc;
  }, {});

  const paymentEntries = Object.entries(paymentMap).sort(
    (a, b) => b[1].total - a[1].total,
  );

  return (
    <div
      className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* First Div */}
      <div className="border border-gray-300 rounded-xl p-4 bg-white">
        <h2 className="text-sm font-semibold text-gray-700 mb-4">
          Order Statistics
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
          <StatCard
            label="Total Orders"
            value={orders.length}
          />

          <StatCard
            label="Revenue"
            value={formatAmount(totalRevenue)}
            valueColor="text-green-600"
          />

          <StatCard
            label="Delivered"
            value={deliveredCount}
            valueColor="text-green-600"
          />

          <StatCard
            label="Cancelled"
            value={cancelledCount}
            valueColor="text-red-500"
          />

          <StatCard
            label="Shipped"
            value={shippedCount}
            valueColor="text-blue-500"
          />

          <StatCard
            label="Pending"
            value={pendingCount}
            valueColor="text-yellow-500"
          />
        </div>
      </div>

      {/* Second Div */}
      <div className="border border-gray-300 rounded-xl p-4 bg-white">
        <div className="flex items-center gap-2 mb-4">
          <IndianRupee size={16} className="text-gray-700" />

          <h2 className="text-sm font-semibold text-gray-700">
            Payment Breakdown
          </h2>
        </div>

        <div className="space-y-4">
          {paymentEntries.map(([method, { count, total }]) => {
            const cfg = paymentConfig[method] || {
              icon: IndianRupee,
            };

            const Icon = cfg.icon;

            return (
              <div
                key={method}
                className="border border-gray-200 rounded-lg p-3"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Icon size={16} className="text-gray-700" />

                    <span className="text-sm font-medium text-gray-700">
                      {method}
                    </span>
                  </div>

                  <span className="text-xs text-gray-500">
                    {count} order{count > 1 ? "s" : ""}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="w-full bg-gray-200 h-2 rounded-full mr-3 overflow-hidden">
                    <div
                      className="bg-gray-600 h-2 rounded-full"
                      style={{
                        width: `${
                          totalRevenue > 0
                            ? (total / totalRevenue) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>

                  <span className="text-sm font-semibold text-gray-800 whitespace-nowrap">
                    {formatAmount(total)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default OrdersSummary;