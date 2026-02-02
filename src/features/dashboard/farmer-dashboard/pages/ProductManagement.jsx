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
      totalProducts: products.length,
      lowStock: 0,
      stockOut: products.length,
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

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-xs sm:text-sm">
              <thead className="bg-[var(--color-black-hover)] sticky top-0 z-10">
                <tr>
                  {[
                    "Product",
                    "Price",
                    "Stock",
                    "Batch",
                    "Expiry",
                    "Status",
                    "Actions",
                  ].map((h) => (
                    <th
                      key={h}
                      className="py-2 sm:py-3 text-center
                                 text-xs font-semibold whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {products.map((p) => {
                  const stockColor =
                    p.quantity === 0
                      ? "text-[var(--color-error)]"
                      : p.quantity <= 10
                      ? "text-[var(--color-secondary)]"
                      : "text-[var(--color-primary)]";

                  return (
                    <tr
                      key={p.id}
                      className="border-t border-[var(--color-gray)]
                                 hover:bg-[var(--color-black-hover)] transition"
                    >
                      <td className="py-3 font-medium text-left whitespace-nowrap">
                        {p.name}
                      </td>

                      <td className="py-3 text-center whitespace-nowrap">
                        ₹{p.price}
                      </td>

                      <td
                        className={`py-3 text-center font-semibold whitespace-nowrap ${stockColor}`}
                      >
                        {p.quantity}
                      </td>

                      <td className="py-3 text-center whitespace-nowrap">
                        {p.batchNo}
                      </td>

                      <td className="py-3 text-center whitespace-nowrap">
                        {p.expiryDate}
                      </td>

                      <td className="py-3 text-center whitespace-nowrap">
                        <span
                          className={`inline-flex px-2 items-center py-0.5 sm:py-1
                            rounded-full text-[10px] sm:text-xs font-semibold
                            ${
                              p.published
                                ? "bg-[var(--color-primary)] text-white"
                                : "bg-[var(--color-gray)] text-[var(--color-black)]"
                            }`}
                        >
                          {p.published ? "Published" : "Unpublished"}
                        </span>
                      </td>

                      <td className="py-3 whitespace-nowrap">
                        <div className="flex justify-center gap-1 sm:gap-2">
                          <button
                            onClick={() => updateStock(p.id, "inc")}
                            className="py-1 px-1 rounded-lg bg-[var(--color-primary)]
                                       text-white text-[10px] sm:text-xs"
                          >
                            +
                          </button>

                          <button
                            onClick={() => updateStock(p.id, "dec")}
                            className="py-1 px-1 rounded-lg bg-[var(--color-error)]
                                       text-white text-[10px] sm:text-xs"
                          >
                            -
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* ================= FOOTER ================= */}
        <div className="text-[10px] sm:text-xs text-[var(--color-black)] text-right">
          Last updated: {productData.lastUpdated}
        </div>

      </div>
    </ContentWrapper>
  );
}
