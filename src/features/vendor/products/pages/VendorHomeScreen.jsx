import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  ShoppingCart,
  Package,
  Truck,
  TrendingUp,
} from "lucide-react";
import ContentWrapper from "@/components/shared/ContentWrapper";

/* ===================== DATA ===================== */

const stats = [
  {
    label: "Total Agro Revenue",
    value: "₹0",
    icon: TrendingUp,
    color: "var(--color-primary)",
  },
  {
    label: "Total Farm Orders",
    value: "0",
    icon: ShoppingCart,
    color: "var(--color-secondary)",
  },
  {
    label: "Products",
    value: "0",
    icon: Package,
    color: "var(--color-primary)",
  },
  {
    label: "Pending Dispatches",
    value: "0",
    icon: Truck,
    color: "var(--color-error)",
  },
];

const monthlyData = [
  { month: "Jan", revenue: 0 },
  { month: "Feb", revenue: 0 },
  { month: "Mar", revenue: 0 },
  { month: "Apr", revenue: 0 },
  { month: "May", revenue: 0 },
  { month: "Jun", revenue: 0 },
];

const lowStock = [
  { name: "N/A", qty: 0 },
  { name: "N/A", qty: 0 },
  { name: "N/A", qty: 0 },
  { name: "N/A", qty: 0 },
];

const recentOrders = [
  { id: "N/A", customer: "N/A", status: "N/A", amount: "₹0" },
];

const pendingOrders = [
  { id: "N/A", buyer: "N/A", days: "N/A", amount: "₹0" },
  { id: "N/A", buyer: "N/A", days: "N/A", amount: "₹0" },
];

const dispatchStats = [
  { label: "Processing", value: 0, color: "var(--color-secondary)" },
  { label: "Ready to Ship", value: 0, color: "var(--color-primary)" },
  { label: "Delayed", value: 0, color: "var(--color-error)" },
];

const creditBuyers = [
  { name: "N/A", status: "Active", amount: "₹0" },
  { name: "N/A", status: "Barred", amount: "₹0" },
  { name: "N/A", status: "Blacklisted", amount: "₹0" },
];

const creditSaleMatrix = [
  { label: "Total Credit Sales", value: "₹0" },
  { label: "Pending Credit", value: "₹0" },
  { label: "Overdue Credit", value: "₹0" },
];

const creditSettlement = {
  totalSettled: "₹0",
};

const salesReturnMatrix = [
  { label: "Total Returns", value: 0 },
  { label: "Return Value", value: "₹0" },
  { label: "Return Pending", value: 0 },
];

/* ===================== COMPONENT ===================== */

export default function VendorDashboard() {
  return (
    <ContentWrapper>
      <div className="min-h-screen bg-[var(--color-light)] py-6 space-y-8">

        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-black)]">
            Ziraat Vendor Dashboard
          </h1>
          <p className="text-sm text-gray-500">
            Products sales, inventory & agricultural performance overview
          </p>
        </div>

        {/* ===================== STATS ===================== */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="bg-white rounded-xl p-5 border border-[var(--color-gray)] shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center rounded-lg"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <Icon size={20} style={{ color: item.color }} />
                  </div>

                  <p className="text-sm font-medium text-gray-600">
                    {item.label}
                  </p>
                </div>

                <h3
                  className="text-2xl font-semibold"
                  style={{ color: item.color }}
                >
                  {item.value}
                </h3>
              </div>
            );
          })}
        </div>

        {/* ===================== CHART + LOW STOCK ===================== */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-[var(--color-gray)] shadow-sm">
            <h2 className="text-lg font-semibold mb-1">
              Monthly Product Revenue (₹)
            </h2>

            <p className="text-sm text-gray-500 mb-4">
              Revenue from products
            </p>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="var(--color-secondary)"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Low Stock */}
          <div className="bg-white rounded-xl p-6 border border-[var(--color-gray)] shadow-sm">
            <h2 className="text-lg font-semibold mb-4">
              Low Stock – Products
            </h2>

            <ul className="space-y-3">
              {lowStock.map((item, index) => (
                <li
                  key={index}
                  className="flex justify-between items-center border border-[var(--color-gray)] rounded-lg p-3"
                >
                  <div>
                    <p className="font-medium">{item.name}</p>

                    <p
                      className={`text-xs ${
                        item.qty === 0
                          ? "text-red-500"
                          : "text-green-600"
                      }`}
                    >
                      {item.qty === 0
                        ? "Out of stock"
                        : `${item.qty} packs left`}
                    </p>
                  </div>

                  <span className="text-xs font-medium text-red-500">
                    Alert
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ===================== RECENT ORDERS ===================== */}

        <div className="bg-white rounded-xl p-6 border border-[var(--color-gray)] shadow-sm">
          <h2 className="text-lg font-semibold mb-4">
            Recent Farm Orders
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-gray-600">
                  <th className="py-3 text-left">Order ID</th>
                  <th className="text-left">Buyer</th>
                  <th className="text-left">Status</th>
                  <th className="text-left">Amount</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((o, index) => (
                  <tr key={index} className="border-b last:border-none">
                    <td className="py-3 font-medium">{o.id}</td>
                    <td>{o.customer}</td>
                    <td className="text-[var(--color-secondary)] font-medium">
                      {o.status}
                    </td>
                    <td>{o.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ===================== PENDING + DISPATCH ===================== */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Pending Orders */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-[var(--color-gray)] shadow-sm">
            <h2 className="text-lg font-semibold mb-4">
              Pending Orders
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-gray-600">
                    <th className="py-3 text-left">Order</th>
                    <th className="text-left">Buyer</th>
                    <th className="text-left">Days</th>
                    <th className="text-left">Amount</th>
                  </tr>
                </thead>

                <tbody>
                  {pendingOrders.map((o, index) => (
                    <tr key={index} className="border-b last:border-none">
                      <td className="py-3 font-medium">{o.id}</td>
                      <td>{o.buyer}</td>
                      <td className="text-[var(--color-secondary)]">
                        {o.days}
                      </td>
                      <td>{o.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Dispatch Status */}
          <div className="bg-white rounded-xl p-6 border border-[var(--color-gray)] shadow-sm">
            <h2 className="text-lg font-semibold mb-6">
              Dispatch Status
            </h2>

            <ul className="space-y-5">
              {dispatchStats.map((item) => (
                <li key={item.label}>
                  <div className="flex justify-between text-sm mb-2">
                    <span>{item.label}</span>

                    <span
                      className="font-semibold"
                      style={{ color: item.color }}
                    >
                      {item.value}
                    </span>
                  </div>

                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.min(item.value * 10, 100)}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>

            <p className="text-xs text-gray-500 mt-5">
              Live overview of current order dispatch stages
            </p>
          </div>
        </div>

        {/* ===================== CREDIT MANAGEMENT ===================== */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Credit Buyers */}
          <div className="bg-white rounded-xl p-6 border border-[var(--color-gray)] shadow-sm">
            <h2 className="text-lg font-semibold mb-4">
              No. of Credit Buyers
            </h2>

            <p className="text-sm mb-4 text-gray-500">
              Total Buyers on Credit: {creditBuyers.length}
            </p>

            <ul className="space-y-3">
              {creditBuyers.map((buyer, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between border border-[var(--color-gray)] rounded-lg p-3"
                >
                  <div>
                    <p className="font-medium">{buyer.name}</p>
                    <p className="text-xs text-gray-500">
                      Credit: {buyer.amount}
                    </p>
                  </div>

                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-sm
                    ${
                      buyer.status === "Active"
                        ? "bg-[var(--color-primary)] text-white"
                        : buyer.status === "Barred"
                        ? "bg-[var(--color-secondary)] text-white"
                        : "bg-[var(--color-error)] text-white"
                    }`}
                  >
                    {buyer.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Credit Matrix */}
          <div className="bg-white rounded-xl p-6 border border-[var(--color-gray)] shadow-sm">
            <h2 className="text-lg font-semibold mb-4">
              Credit Sale Matrix
            </h2>

            <ul className="space-y-3">
              {creditSaleMatrix.map((item, index) => (
                <li
                  key={index}
                  className="flex justify-between border border-[var(--color-gray)] rounded-lg p-3"
                >
                  <span className="text-sm">{item.label}</span>
                  <span className="font-semibold text-[var(--color-secondary)]">
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Credit Settlement */}
          <div className="bg-white rounded-xl p-6 border border-[var(--color-gray)] shadow-sm">
            <h2 className="text-lg font-semibold mb-4">
              Credit Settlement
            </h2>

            <div className="flex items-center justify-between p-4 border border-[var(--color-gray)] rounded-lg">
              <span className="text-sm text-gray-500">
                Total Settled Credit
              </span>

              <span className="text-lg font-semibold text-[var(--color-primary)]">
                {creditSettlement.totalSettled}
              </span>
            </div>
          </div>
        </div>

        {/* ===================== SALES RETURN ===================== */}

        <div className="bg-white rounded-xl p-6 border border-[var(--color-gray)] shadow-sm">
          <h2 className="text-lg font-semibold mb-6">
            Sales Return Matrix
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {salesReturnMatrix.map((item, index) => (
              <div
                key={index}
                className="border border-[var(--color-gray)] rounded-lg p-4 text-center"
              >
                <p className="text-sm text-gray-500 mb-1">
                  {item.label}
                </p>

                <p className="text-lg font-semibold text-[var(--color-primary)]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </ContentWrapper>
  );
}