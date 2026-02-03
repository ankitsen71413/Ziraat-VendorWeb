import React, { useMemo, useState } from "react";
import productData from "@/data/productData.json";
import productStats from "@/data/productStats.json";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";
import ContentWrapper from "@/components/shared/ContentWrapper";

/* ================= STAT CARD ================= */
function StatCard({ title, value }) {
  return (
    <div
      className="bg-[var(--color-white)] border border-[var(--color-gray)]
                 rounded-xl p-4 sm:p-5 shadow-sm hover:shadow-md transition
                 min-w-0"
    >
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

/* ================= MAIN COMPONENT ================= */
export default function ProductManagement() {
  const [products, setProducts] = useState(productData.products);

  const updateStock = (id, type) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        return {
          ...p,
          quantity:
            type === "inc" ? p.quantity + 1 : Math.max(0, p.quantity - 1),
        };
      }),
    );
  };

  const stats = useMemo(
    () => ({
      totalProducts: 0,
      lowStock: 0,
      stockOut: 0,
      expiringSoon: 0,
    }),
    [products],
  );

  return (
    <ContentWrapper>
      <div className="space-y-6 py-4">
        <VendorDashboardHeader
          title="Product Management Inventory"
          description="Manage your product listings, stock levels, and availability with ease."
        />

        {/* ================= STATS ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {productStats.cards.map((card) => (
            <StatCard
              key={card.key}
              title={card.title}
              value={stats[card.key]}
            />
          ))}
        </div>

        {/* ================= PRODUCT TABLE ================= */}
        <div
          className="bg-[var(--color-white)] border border-[var(--color-gray)]
                     rounded-xl sm:rounded-2xl shadow-sm overflow-hidden"
        >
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
                  <th className="p-3 text-center">Price</th>
                  <th className="p-3 text-center">Stock</th>
                  <th className="p-3 text-center">Status</th>
                </tr>
              </thead>

              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-b last:border-none">
                    <td className="p-3">{p.name}</td>
                    <td className="p-3 text-center">₹{p.price}</td>
                    <td className="p-3 text-center">{p.quantity}</td>
                    <td className="p-3 text-center">
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          p.published
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {p.published ? "Published" : "Draft"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ================= FOOTER ================= */}
        {/* <div className="text-[10px] sm:text-xs text-[var(--color-black)] text-right">
          Last updated: {productData.lastUpdated}
        </div> */}
      </div>
    </ContentWrapper>
  );
}
