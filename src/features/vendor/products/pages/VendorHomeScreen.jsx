import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ShoppingCart, Package, Truck, TrendingUp } from "lucide-react";
import ContentWrapper from "@/components/shared/ContentWrapper";
import { useVendorDashboard } from "@/hooks/HomeHooks/useHomeData";
import Spinner from "@/components/ui/Spinner";

const inr = (amount) =>
  `₹${Number(amount).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// Short label — used for Y-axis ticks AND any stat that should read in
// K / L / Cr instead of the full rupee amount (e.g. Total Agro Revenue).
const shortInr = (value) => {
  const num = Number(value) || 0;
  const sign = num < 0 ? "-" : "";
  const abs = Math.abs(num);

  if (abs >= 10000000) return `${sign}₹${(abs / 10000000).toFixed(2)} Cr`;
  if (abs >= 100000) return `${sign}₹${(abs / 100000).toFixed(2)} L`;
  if (abs >= 1000) return `${sign}₹${(abs / 1000).toFixed(2)} K`;
  return `${sign}₹${abs.toFixed(2)}`;
};

export default function VendorDashboard() {
  const { data, isLoading, isError } = useVendorDashboard();

  if (isLoading) {
    return (
      <ContentWrapper>
        <div className="min-h-screen flex items-center justify-center text-[var(--color-black)]">
          <Spinner />
        </div>
      </ContentWrapper>
    );
  }

  if (isError || !data) {
    return (
      <ContentWrapper>
        <div className="min-h-screen flex items-center justify-center text-[var(--color-error)]">
          Failed to load dashboard data.
        </div>
      </ContentWrapper>
    );
  }

  const stats = [
    {
      label: "Total Agro Revenue",
      value: shortInr(data.totalAgroRevenue),
      icon: TrendingUp,
      color: "var(--color-primary)",
    },
    {
      label: "Total Farm Orders",
      value: data.totalFarmOrders,
      icon: ShoppingCart,
      color: "var(--color-secondary)",
    },
    {
      label: "Products",
      value: data.products,
      icon: Package,
      color: "var(--color-primary)",
    },
    {
      label: "Pending Dispatches",
      value: data.pendingDispatches,
      icon: Truck,
      color: "var(--color-error)",
    },
  ];

  const monthlyData = data.monthlyProductRevenue.map((m) => ({
    month: m.month,
    revenue: m.amount,
  }));

  const lowStock = data.lowStockProducts;
  const recentOrders = data.recentFarmOrders;
  const pendingOrders = data.pendingOrders;

  const dispatchStats = [
    {
      label: "Processing",
      value: data.dispatchStatus.processing,
      color: "var(--color-secondary)",
    },
    {
      label: "Ready to Ship",
      value: data.dispatchStatus.readyToShip,
      color: "var(--color-primary)",
    },
    {
      label: "Delayed",
      value: data.dispatchStatus.delayed,
      color: "var(--color-error)",
    },
  ];

  const creditBuyers = data.creditBuyers.buyers;
  const totalBuyersOnCredit = data.creditBuyers.totalBuyersOnCredit;

  const creditSaleMatrix = [
    {
      label: "Total Credit Sales",
      value: inr(data.creditSaleMatrix.totalCreditSales),
    },
    {
      label: "Pending Credit",
      value: inr(data.creditSaleMatrix.pendingCredit),
    },
    {
      label: "Overdue Credit",
      value: inr(data.creditSaleMatrix.overdueCredit),
    },
  ];

  const salesReturnMatrix = [
    { label: "Total Returns", value: data.salesReturnMatrix.totalReturns },
    { label: "Return Value", value: inr(data.salesReturnMatrix.returnValue) },
    { label: "Return Pending", value: data.salesReturnMatrix.returnPending },
  ];

  const totalSettledCredit = inr(data.creditSettlement.totalSettledCredit);

  const totalDispatches =
    data.dispatchStatus.processing +
      data.dispatchStatus.readyToShip +
      data.dispatchStatus.delayed || 1;

  return (
    <ContentWrapper>
      <div className="min-h-screen bg-[var(--color-light)] py-6 space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-black)]">
            Ziraat Vendor Dashboard
          </h1>
          <p className="text-sm text-[var(--color-black)]">
            Products sales, inventory & agricultural performance overview
          </p>
        </div>

        {/* Stats */}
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
                    <Icon size={22} style={{ color: item.color }} />
                  </div>
                  <p className="text-sm font-medium text-[var(--color-black)]">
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

        {/* Revenue Chart + Low Stock */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-[var(--color-gray)] shadow-sm">
            <h2 className="text-lg font-semibold mb-1">
              Monthly Product Revenue
            </h2>
            <p className="text-sm text-[var(--color-gray-dark)] mb-4">
              Revenue from products
            </p>
            <div className="h-64" style={{ outline: "none" }} tabIndex={-1}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyData} style={{ outline: "none" }}>
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={shortInr} width={70} />
                  <Tooltip formatter={(v) => [inr(v), "Revenue"]} />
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
            <h2 className="text-lg font-semibold mb-4">Low Stock – Products</h2>
            {lowStock.length === 0 ? (
              <p className="text-sm text-[var(--color-gray-dark)]">
                No low stock products.
              </p>
            ) : (
              <ul className="space-y-3">
                {lowStock.map((item) => (
                  <li
                    key={item.vendorProductId}
                    className="flex justify-between items-center border border-[var(--color-gray)] rounded-lg p-3"
                  >
                    <div>
                      <p className="font-medium">{item.productName}</p>
                      <p
                        className={`text-xs ${
                          item.stock === 0
                            ? "text-[var(--color-error)]"
                            : "text-[var(--color-secondary)]"
                        }`}
                      >
                        {item.stock === 0
                          ? "Out of stock"
                          : `${item.stock} units left`}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-sm ${
                        item.stock === 0
                          ? "bg-[var(--color-error)] text-white"
                          : "bg-orange-100 text-orange-600"
                      }`}
                    >
                      {item.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Recent Farm Orders */}
        <div className="bg-white rounded-xl p-6 border border-[var(--color-gray)] shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Recent Farm Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-[var(--color-secondary)]">
                  <th className="py-3 text-left">Order ID</th>
                  <th className="text-left">Buyer</th>
                  <th className="text-left">Status</th>
                  <th className="text-left">Amount</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o, index) => (
                  <tr key={index} className="border-b last:border-none">
                    <td className="py-3 font-medium">#{o.orderId}</td>
                    <td className="max-w-[140px] truncate">{o.buyer}</td>
                    <td className="text-[var(--color-secondary)] font-medium">
                      {o.status}
                    </td>
                    <td>{inr(o.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pending Orders + Dispatch Status */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-[var(--color-gray)] shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Pending Orders</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-[var(--color-secondary)]">
                    <th className="py-3 text-left">Order</th>
                    <th className="text-left">Buyer</th>
                    <th className="text-left">Days</th>
                    <th className="text-left">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingOrders.map((o, index) => (
                    <tr key={index} className="border-b last:border-none">
                      <td className="py-3 font-medium">#{o.orderId}</td>
                      <td className="max-w-[140px] truncate">{o.buyer}</td>
                      <td className="text-[var(--color-secondary)]">
                        {o.days}d
                      </td>
                      <td>{inr(o.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-[var(--color-gray)] shadow-sm">
            <h2 className="text-lg font-semibold mb-6">Dispatch Status</h2>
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
                  <div className="w-full h-2 bg-[var(--color-gray)] rounded-full">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.round((item.value / totalDispatches) * 100)}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[var(--color-black)] mt-5">
              Live overview of current order dispatch stages
            </p>
          </div>
        </div>

        {/* Credit Buyers + Credit Sale Matrix + Credit Settlement */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 border border-[var(--color-gray)] shadow-sm">
            <h2 className="text-lg font-semibold mb-4">No. of Credit Buyers</h2>
            <p className="text-sm mb-4 text-[var(--color-secondary)]">
              Total Buyers on Credit: {totalBuyersOnCredit}
            </p>
            <ul className="space-y-3">
              {creditBuyers.map((buyer, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between border border-[var(--color-gray)] rounded-lg p-3"
                >
                  <div>
                    <p className="font-medium">{buyer.customerName}</p>
                    <p className="text-xs text-[var(--color-secondary)]">
                      Credit: {inr(buyer.credit)}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-sm ${
                      buyer.status === "Active"
                        ? "bg-[var(--color-primary)] text-[var(--color-white)]"
                        : buyer.status === "Barred"
                          ? "bg-[var(--color-secondary)] text-[var(--color-white)]"
                          : "bg-[var(--color-error)] text-[var(--color-white)]"
                    }`}
                  >
                    {buyer.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl p-6 border border-[var(--color-gray)] shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Credit Sale Matrix</h2>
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

          <div className="bg-white rounded-xl p-6 border border-[var(--color-gray)] shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Credit Settlement</h2>
            <div className="flex items-center justify-between p-4 border border-[var(--color-gray)] rounded-lg">
              <span className="text-sm text-[var(--color-black)]">
                Total Settled Credit
              </span>
              <span className="text-lg font-semibold text-[var(--color-primary)]">
                {totalSettledCredit}
              </span>
            </div>
          </div>
        </div>

        {/* Sales Return Matrix */}
        <div className="bg-white rounded-xl p-6 border border-[var(--color-gray)] shadow-sm">
          <h2 className="text-lg font-semibold mb-6">Sales Return Matrix</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {salesReturnMatrix.map((item, index) => (
              <div
                key={index}
                className="border border-[var(--color-gray)] rounded-lg p-4 text-center"
              >
                <p className="text-sm text-[var(--color-black)] mb-1">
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
