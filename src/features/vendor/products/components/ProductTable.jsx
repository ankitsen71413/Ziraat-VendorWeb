import { useState } from "react";
import { Pencil, ArrowUpDown, Trash2, ArrowRight } from "lucide-react";

import ProductDetailsModal from "./ProductDetailsModal";
import Spinner from "@/components/ui/Spinner";

export default function ProductTable({
  products = [],
  onRemove,
  onEdit,
  sortBy,
  setSortBy,
  reverse,
  setReverse,
  isLoading = false,
}) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [open, setOpen] = useState(false);

  // ================= SORT =================
  const handleSort = (key) => {
    if (sortBy === key) {
      setReverse(!reverse);
    } else {
      setSortBy(key);
      setReverse(false);
    }
  };

  // ================= VIEW =================
  const handleView = (product) => {
    setSelectedProduct(product);
    setOpen(true);
  };

  // ================= SORT HEADER =================
  const SortHeader = ({ label, sortKey }) => {
    const active = sortBy === sortKey;

    return (
      <button
        onClick={() => handleSort(sortKey)}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-black)]"
      >
        {label}
        <ArrowUpDown
          size={14}
          className={`transition ${
            active ? "opacity-100" : "opacity-40"
          } ${active && reverse ? "rotate-180" : ""}`}
        />
      </button>
    );
  };

  // ================= LOADING / EMPTY (no table shown, just the spinner) =================
  if (isLoading || products.length === 0) {
    return (
      <div className="flex items-center justify-center py-16">
        <Spinner />
      </div>
    );
  }

  return (
    <>
      {/* ================= TABLE ================= */}
      <div className="bg-[var(--color-white)] border border-[var(--color-gray)] rounded-sm overflow-hidden mb-10">
        <div className="overflow-x-auto">
          <table className="min-w-max w-full text-xs table-auto">
            {/* HEADER */}
            <thead className="sticky top-0 z-10 bg-[var(--color-gray)] border-b">
              <tr>
                <th className="px-6 py-4 text-left">
                  <SortHeader label="Product" sortKey="ProductName" />
                </th>

                <th className="px-6 py-4 text-left">
                  <SortHeader label="Batch No." sortKey="BatchNumber" />
                </th>

                <th className="px-6 py-4 text-left">
                  <SortHeader label="MFG Date" sortKey="ManufacturingDate" />
                </th>

                <th className="px-6 py-4 text-left">
                  <SortHeader label="Expiry Date" sortKey="ExpiryDate" />
                </th>

                {/* <th className="px-6 py-4 text-left">
                  <SortHeader label="MRP" sortKey="MaximumRetailPrice" />
                </th>

                <th className="px-6 py-4 text-left">
                  <SortHeader label="Sale Price" sortKey="discountPrice" />
                </th> */}

                <th className="px-6 py-4 text-left">
                  <SortHeader label="Stock" sortKey="StockQuantity" />
                </th>

                <th className="px-6 py-4 text-center">
                  <SortHeader label="Status" sortKey="IsActive" />
                </th>

                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            {/* BODY */}
            <tbody>
              {products.map((p) => (
                <tr
                  key={p.id}
                  className="border-b hover:bg-[var(--color-gray)]/40 transition cursor-pointer"
                >
                  <td
                    className="px-6 py-4 text-sm font-medium hover:underline"
                    style={{ color: "var(--color-primary)" }}
                    onClick={() => handleView(p)}
                  >
                    {p.productName}
                  </td>

                  <td className="px-6 py-4 font-semibold text-sm">
                    {p.batchNumber}
                  </td>

                  <td className="px-6 py-4 text-sm">
                    {new Date(p.manufacturingDate).toLocaleDateString()}
                  </td>

                  <td className="px-6 py-4 text-sm">
                    {p.expiryDate
                      ? new Date(p.expiryDate).toLocaleDateString()
                      : "—"}
                  </td>

                  {/* <td className="px-6 py-4 text-sm">
                    ₹{p.maximumRetailPrice}
                  </td>

                  <td className="px-10 py-4 text-sm">₹{p.discountPrice}</td> */}

                  <td className="px-6 py-4 text-sm">{p.stockQuantity}</td>

                  <td className="px-6 py-4 text-center text-sm">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        p.isActive
                          ? "bg-green-100 text-[var(--color-primary)]"
                          : "bg-red-100 text-[var(--color-error)]"
                      }`}
                    >
                      {p.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>

                  {/* ACTIONS */}
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end items-center gap-2">
                      <button onClick={() => onEdit(p)}>
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => onRemove(p)}
                        className="text-[var(--color-error)]"
                      >
                        <Trash2 size={16} />
                      </button>

                      {/* VIEW BUTTON */}
                      <button
                        onClick={() => handleView(p)}
                        className="flex items-center justify-center text-[var(--color-primary)]"
                      >
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ================= MODAL ================= */}
      {open && (
        <ProductDetailsModal
          open={open}
          product={selectedProduct}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
