import React from "react";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";
import ContentWrapper from "@/components/shared/ContentWrapper";
import { useProductManagementAnalytics } from "@/hooks/HomeHooks/AnalyticsHoooks/useProductManagement";
import Spinner from "@/components/ui/Spinner";

const inr = (amount) =>
  `₹${Number(amount).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

function StatCard({ title, value }) {
  return (
    <div className="bg-[var(--color-white)] border border-[var(--color-gray)] rounded-xl p-4 sm:p-5 transition min-w-0">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] sm:text-xs text-[var(--color-black)] truncate">
          {title}
        </p>
        <p className="text-base sm:text-lg font-semibold text-[var(--color-black)] truncate">
          {value}
        </p>
      </div>
    </div>
  );
}

const statusStyles = {
  Available: "text-[var(--color-primary)] bg-green-50",
  "Low Stock": "text-orange-600 bg-orange-50",
  "Out of Stock": "text-[var(--color-error)] bg-red-50",
};

export default function ProductManagement() {
  const { data, isLoading, isError } = useProductManagementAnalytics();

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
          Failed to load product data.
        </div>
      </ContentWrapper>
    );
  }

  const statCards = [
    { title: "Total Products", value: data.totalProducts },
    { title: "Low Stock", value: data.lowStock },
    { title: "Out of Stock", value: data.stockOut },
    { title: "Expiring Soon (30 days)", value: data.expiringSoon30Days },
  ];

  return (
    <ContentWrapper>
      <div className="space-y-6 py-4">
        <VendorDashboardHeader
          title="Product Management Inventory"
          description="Manage your product listings, stock levels, and availability with ease."
        />

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {statCards.map((card) => (
            <StatCard key={card.title} title={card.title} value={card.value} />
          ))}
        </div>

        {/* Product Table */}
        <div className="bg-[var(--color-white)] border border-[var(--color-gray)] rounded-xl sm:rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-[var(--color-gray)]">
            <h2 className="text-base sm:text-lg font-semibold text-[var(--color-black)]">
              Product Listing & Stock Management
            </h2>
          </div>

          <div className="border rounded-lg bg-white overflow-x-auto">
            <table className="w-full min-w-[700px] text-sm">
              <thead className="border-b bg-gray-50">
                <tr>
                  <th className="p-3 text-left">Product</th>
                  <th className="p-3 text-left">Batch No.</th>
                  <th className="p-3 text-center">Price</th>
                  <th className="p-3 text-center">Stock</th>
                  <th className="p-3 text-center">Status</th>
                </tr>
              </thead>

              <tbody>
                {data.products.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-16 text-center text-sm text-[var(--color-muted-text)]"
                    >
                      No products found.
                    </td>
                  </tr>
                ) : (
                  data.products.map((p) => (
                    <tr
                      key={p.vendorProductId}
                      className="border-b last:border-none"
                    >
                      <td className="p-3 font-medium text-[var(--color-black)]">
                        {p.productName}
                      </td>
                      <td className="p-3 text-[var(--color-black)]">
                        {p.batchNumber || "—"}
                      </td>
                      <td className="p-3 text-center font-semibold text-[var(--color-black)]">
                        {inr(p.price)}
                      </td>
                      <td className="p-3 text-center text-[var(--color-black)]">
                        {p.stock}
                      </td>
                      <td className="p-3 text-center">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            statusStyles[p.status] ??
                            "text-[var(--color-black)] bg-gray-100"
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ContentWrapper>
  );
}
