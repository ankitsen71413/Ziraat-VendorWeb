import { RemoveCircle } from "@mui/icons-material";
import { Pencil, ArrowUpDown } from "lucide-react";

export default function ProductTable({
  products = [],
  onRemove,
  onEdit,
  sortBy,
  setSortBy,
  reverse,
  setReverse,
}) {
  const handleSort = (key) => {
    if (sortBy === key) {
      setReverse(!reverse);
    } else {
      setSortBy(key);
      setReverse(true);
    }
  };

  const SortHeader = ({ label, sortKey }) => {
    const active = sortBy === sortKey;

    return (
      <button
        onClick={() => handleSort(sortKey)}
        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-black)] transition"
      >
        {label}
        <ArrowUpDown
          size={14}
          className={`transition-transform duration-200
            ${active ? "text-[var(--color-black)]" : ""}
            ${active && reverse ? "rotate-180" : ""}
          `}
        />
      </button>
    );
  };

  return (
    <div className="bg-[var(--color-white)] border border-[var(--color-gray)] rounded-3xl shadow-sm overflow-hidden">
      
    
      <div className="relative overflow-x-auto">
      
        <div className="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-white to-transparent z-10 lg:hidden" />

        <table className="w-full min-w-[900px] text-sm">
          
          {/* 🔹 STICKY HEADER */}
          <thead className="sticky top-0 z-10 bg-[var(--color-gray)]  border-b">
            <tr className="text-[var(--color-black)] ">
              <th className="px-4 md:px-6 py-3 md:py-4 text-left w-[30%]">
                <SortHeader label="Product" sortKey="ProductName" />
              </th>

              <th className="px-4 md:px-6 py-3 md:py-4 text-left w-[14%]">
                <SortHeader label="Price" sortKey="AssignedPrice" />
              </th>

              <th className="px-4 md:px-6 py-3 md:py-4 text-left w-[14%] text-[var(--color-black)]">
                <SortHeader label="Discount" sortKey="discountPrice" />
              </th>

              <th className="px-4 md:px-6 py-3 md:py-4 text-left w-[14%]">
                <SortHeader label="Stock" sortKey="StockQuantity" />
              </th>

              <th className="px-4 md:px-6 py-3 md:py-4 text-left w-[15%]">
                <SortHeader label="Date" sortKey="CreatedOn" />
              </th>

              <th className="px-4 md:px-6 py-3 md:py-4 text-center w-[12%]">
                Status
              </th>

              <th className="px-4 md:px-6 py-3 md:py-4 text-right w-[15%]">
                Actions
              </th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {products.map((p) => (
              <tr
                key={p.id}
                className="border-b last:border-b-0  transition"
              >
                {/* PRODUCT */}
                <td className="px-4 md:px-6 py-3 md:py-4">
                  <span className="text-sm text-[var(--color-black)]">
                    {p.productName}
                  </span>
                </td>

                {/* PRICE */}
                <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[var(--color-black)]">
                  ₹{p.assignedPrice}
                </td>

                {/* DISCOUNT */}
                <td className="px-4 md:px-6 py-3 md:py-4 text-[var(--color-black)]">
                  {p.discountPrice}
                </td>

                {/* STOCK */}
                <td className="px-4 md:px-6 py-3 md:py-4">
                  <span
                    className={`font-medium ${
                      p.stockQuantity > 0
                        ? "text-[var(--color-black)]"
                        : "text-[var(--color-error)]"
                    }`}
                  >
                    {p.stockQuantity}
                  </span>
                </td>

                {/* DATE */}
                <td className="px-4 md:px-6 py-3 md:py-4 text-[var(--color-black)]">
                  {new Date(p.createdOn).toLocaleDateString()}
                </td>

                {/* STATUS */}
                <td className="px-4 md:px-6 py-3 md:py-4 text-center">
                  <span
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold
                      ${
                        p.isActive
                          ? " text-[var(--color-primary)]"
                          : " text-[var(--color-error)]"
                      }
                    `}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        p.isActive ? "bg-[var(--color-primary)]" : "bg-[var(--color-error)]"
                      }`}
                    />
                    {p.isActive ? "Active" : "Inactive"}
                  </span>
                </td>

                {/* ACTIONS */}
                <td className="px-4 md:px-6 py-3 md:py-4 text-right">
                  <div className="inline-flex gap-2">
                    <button
                      onClick={() => onEdit(p)}
                      className="p-2 rounded-lg border border-[var(--color-gray)] text-[var(--color-black)]  transition"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      onClick={() => onRemove(p)}
                      className="p-2 rounded-lg border border-[var(--color-gray)] text-[var(--color-error)]  transition"
                    >
                      <RemoveCircle fontSize="small" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}
