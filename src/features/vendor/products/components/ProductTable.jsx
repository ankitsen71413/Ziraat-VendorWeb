import { Fragment, useState } from "react";
import { Pencil, ArrowUpDown, Trash2, ArrowRight, ChevronDown, ChevronRight } from "lucide-react";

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
  const [expandedIds, setExpandedIds] = useState({});

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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
              {products.map((p) => {
                const hasVariations = Array.isArray(p.variations) && p.variations.length > 0;
                const isExpanded = !!expandedIds[p.id];

                return (
                  <Fragment key={p.id}>
                    <tr className="border-b hover:bg-[var(--color-gray)]/40 transition cursor-pointer">
                      <td className="px-6 py-4 text-sm font-medium">
                        <div className="flex items-center gap-2">
                          <span
                            className="hover:underline"
                            style={{ color: "var(--color-primary)" }}
                            onClick={() => handleView(p)}
                          >
                            {p.productName}
                          </span>
                          {hasVariations && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleExpand(p.id);
                              }}
                              className="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary-light)] transition"
                            >
                              {isExpanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                              {isExpanded ? "Hide Variants" : `Open Variants (${p.variations.length})`}
                            </button>
                          )}
                        </div>
                      </td>

                      <td className="px-6 py-4 font-semibold text-sm">
                        {hasVariations ? "—" : p.batchNumber || "—"}
                      </td>

                      <td className="px-6 py-4 text-sm">
                        {hasVariations
                          ? "—"
                          : p.manufacturingDate
                            ? new Date(p.manufacturingDate).toLocaleDateString()
                            : "—"}
                      </td>

                      <td className="px-6 py-4 text-sm">
                        {hasVariations
                          ? "—"
                          : p.expiryDate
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

                    {hasVariations && isExpanded &&
                      p.variations.map((v, idx) => (
                        <tr
                          key={`${p.id}-var-${v.id ?? idx}`}
                          className="border-b bg-[var(--color-gray)]/20 text-xs"
                        >
                          <td className="pl-12 pr-6 py-2.5 font-medium text-[var(--color-black)]">
                            <div>↳ {v.name || v.value || v.optionName || `Variant ${idx + 1}`}</div>
                            <div className="text-[11px] text-[var(--color-black)]/60 font-normal">
                              MRP: {v.maximumRetailPrice != null ? `₹${v.maximumRetailPrice}` : "—"} · Sale: {v.assignedPrice != null ? `₹${v.assignedPrice}` : "—"}
                            </div>
                          </td>
                          <td className="px-6 py-2.5 text-[var(--color-black)]/70">
                            {v.batchNumber || "—"}
                          </td>
                          <td className="px-6 py-2.5 text-[var(--color-black)]/70">
                            {v.manufacturingDate
                              ? new Date(v.manufacturingDate).toLocaleDateString()
                              : "—"}
                          </td>
                          <td className="px-6 py-2.5 text-[var(--color-black)]/70">
                            {v.expiryDate
                              ? new Date(v.expiryDate).toLocaleDateString()
                              : "—"}
                          </td>
                          <td className="px-6 py-2.5 font-medium">
                            {v.stockQuantity ?? 0}
                          </td>
                          <td className="px-6 py-2.5 text-center">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-100 text-[var(--color-primary)]">
                              Variant
                            </span>
                          </td>
                          <td className="px-6 py-2.5 text-right">
                            <button
                              type="button"
                              onClick={() => onEdit(p)}
                              className="text-[var(--color-primary)] hover:underline text-xs"
                            >
                              Edit
                            </button>
                          </td>
                        </tr>
                      ))}
                  </Fragment>
                );
              })}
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
