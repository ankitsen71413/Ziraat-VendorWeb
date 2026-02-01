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
                 min-w-0 "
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

  const togglePublish = (id) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, published: !p.published } : p)),
    );
  };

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

  const handleBulkUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    console.log("Uploaded file:", file.name);
  };

  const stats = useMemo(
    () => ({
      totalProducts: products.length,
      lowStock: products.filter((p) => p.quantity > 0 && p.quantity <= 10)
        .length,
      stockOut: products.filter((p) => p.quantity === 0).length,
      expiringSoon: products.filter(
        (p) =>
          new Date(p.expiryDate) <
          new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      ).length,
    }),
    [products],
  );

  return (
    <ContentWrapper>
      <div className="space-y-6 px-4 sm:px-6 lg:px-8 py-4 ">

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
                      className="px-3 sm:px-6 py-2 sm:py-3 text-center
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
                      <td className="px-3 sm:px-6 py-3 font-medium text-left whitespace-nowrap">
                        {p.name}
                      </td>

                      <td className="px-3 sm:px-6 py-3 text-center whitespace-nowrap">
                        ₹{p.price}
                      </td>

                      <td
                        className={`px-3 sm:px-6 py-3 text-center font-semibold whitespace-nowrap ${stockColor}`}
                      >
                        {p.quantity}
                      </td>

                      <td className="px-3 sm:px-6 py-3 text-center whitespace-nowrap">
                        {p.batchNo}
                      </td>

                      <td className="px-3 sm:px-6 py-3 text-center whitespace-nowrap">
                        {p.expiryDate}
                      </td>

                      <td className="px-3 sm:px-6 py-3 text-center whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2 sm:px-3 py-0.5 sm:py-1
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

                      <td className="px-3 sm:px-6 py-3 whitespace-nowrap">
                        <div className="flex justify-center gap-1 sm:gap-2">
                          <button
                            onClick={() => updateStock(p.id, "inc")}
                            className="px-2 py-1 rounded-md bg-[var(--color-primary)]
                                       text-white text-[10px] sm:text-xs"
                          >
                            +
                          </button>

                          <button
                            onClick={() => updateStock(p.id, "dec")}
                            className="px-2 py-1 rounded-md bg-[var(--color-error)]
                                       text-white text-[10px] sm:text-xs"
                          >
                            -
                          </button>

                          <button
                            onClick={() => togglePublish(p.id)}
                            className="px-2 sm:px-3 py-1 rounded-md bg-[var(--color-secondary)]
                                       text-white text-[10px] sm:text-xs"
                          >
                            Toggle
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

        {/* ================= BULK UPLOAD ================= */}
        <div
          className="p-4 sm:p-6 rounded-xl border border-[var(--color-gray)]
                     bg-[var(--color-black-hover)] space-y-4"
        >
          <div>
            <h3 className="font-semibold text-sm sm:text-base text-[var(--color-black)]">
              Bulk Stock Upload
            </h3>
            <p className="text-xs sm:text-sm text-[var(--color-black)]">
              Upload CSV / Excel to update multiple products at once
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center">
            <input
              type="file"
              accept=".csv,.xlsx"
              onChange={handleBulkUpload}
              className="text-xs sm:text-sm text-[var(--color-black)]"
            />

            <button
              className="px-4 sm:px-5 py-2 rounded-lg bg-[var(--color-primary)]
                         text-white text-xs sm:text-sm whitespace-nowrap"
            >
              Upload File
            </button>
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
