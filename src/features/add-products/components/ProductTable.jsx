

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ProductTable({
  items,
  onEdit,
  onDelete,
  onAdd,
}) {
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const rowsPerPage = 5;

  const totalPages = Math.ceil(items.length / rowsPerPage);

  const displayItems = items.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  const handleView = (item) => {
  navigate(`/vendor-products/${item.productId}`);
};
  return (
    <div className="space-y-6 lg:mt-10">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-[var(--color-black)]">
          Added Products
        </h2>

        {/* Desktop Add Button */}
        <button
          onClick={onAdd}
          className="hidden md:block bg-[var(--color-primary)] text-[var(--color-white)] px-4 py-2 rounded-xl font-semibold"
        >
          + Add Product
        </button>
      </div>

      {/* INFO */}
      <div className="text-sm text-[var(--color-overlay)]">
        Showing {(page - 1) * rowsPerPage + 1}–
        {Math.min(page * rowsPerPage, items.length)} of{" "}
        {items.length}
      </div>

      {/* ===================== */}
      {/* DESKTOP TABLE */}
      {/* ===================== */}
      <div className="hidden md:block rounded-3xl shadow-xl overflow-hidden bg-[var(--color-white)]">
        <table className="w-full text-sm table-fixed">
          <thead className="bg-[var(--color-gray)]">
            <tr>
              <th className="px-6 py-4 text-left font-semibold w-[45%]">
                Product
              </th>
              <th className="px-6 py-4 text-center font-semibold w-[15%]">
                Price
              </th>
              <th className="px-6 py-4 text-center font-semibold w-[15%]">
                Discount
              </th>
              <th className="px-6 py-4 text-center font-semibold w-[10%]">
                Qty
              </th>
              <th className="px-6 py-4 text-right font-semibold w-[15%]">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {displayItems.map((item, i) => {
              const visiblePerks = item.perks?.slice(0, 3) || [];
              const extraCount =
                (item.perks?.length || 0) - visiblePerks.length;

              const imageSrc = item.image || "/placeholder.png";

              return (
                <tr key={i} className="border-t">
                  <td className="px-6 py-4">
                    <div className="flex gap-4">
                      <img
                        src={imageSrc}
                        alt={item.title}
                        className="w-14 h-14 rounded-lg object-cover border"
                      />

                      <div className="max-w-md">
                        <p className="font-semibold text-[var(--color-black)]">
                          {item.title}
                        </p>

                        <p className="text-xs text-[var(--color-overlay)] line-clamp-2">
                          {item.description}
                        </p>

                        <div className="mt-2 flex flex-wrap gap-2">
                          {visiblePerks.map((perk, idx) => (
                            <span
                              key={idx}
                              className="text-xs bg-green-100 text-[var(--color-primary)] px-2 py-1 rounded-full"
                            >
                              {perk}
                            </span>
                          ))}
                          {extraCount > 0 && (
                            <span className="text-xs text-[var(--color-overlay)]">
                              +{extraCount} more
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-center font-medium">
                    ₹{item.price}
                  </td>

                  <td className="px-6 py-4 text-center">
                    ₹{item.discountPrice || "—"}
                  </td>

                  <td className="px-6 py-4 text-center">
                    {item.quantity}
                  </td>

                  <td className="px-6 py-4 text-right">
                    <div className="flex flex-col items-end gap-1">
                      <div>
                        <button
                          onClick={() => onEdit(i)}
                          className="text-[var(--color-secondary)] mr-3"
                        >
                          <Pencil size={14} />
                        </button>

                        <button
                          onClick={() => onDelete(i)}
                          className="text-[var(--color-error)]"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <button
                        onClick={() => handleView(item)}
                        className="text-xs text-[var(--color-primary)] hover:underline"
                      >
                        View details
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-3 py-1 rounded-lg border disabled:opacity-40"
          >
            Prev
          </button>

          {Array.from({ length: totalPages }).map((_, i) => {
            const pageNum = i + 1;
            return (
              <button
                key={pageNum}
                onClick={() => setPage(pageNum)}
                className={`px-3 py-1 rounded-lg border text-sm ${
                  page === pageNum
                    ? "bg-[var(--color-primary)] text-[var(--color-white)]"
                    : "hover:bg-[var(--color-overlay)]"
                }`}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-3 py-1 rounded-lg border disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}

      {/* ===================== */}
      {/* MOBILE CARDS */}
      {/* ===================== */}
      <div className="md:hidden space-y-4">
        {displayItems.map((item, i) => {
          const imageSrc = item.image || "/placeholder.png";

          return (
            <div
              key={i}
              className="bg-[var(--color-white)] rounded-2xl p-4 shadow space-y-3"
            >
              <div className="flex gap-3">
                <img
                  src={imageSrc}
                  alt={item.title}
                  className="w-16 h-16 rounded-lg object-cover border"
                />

                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-[var(--color-black)]">
                      {item.title}
                    </h3>

                    <div className="flex gap-3">
                      <button
                        onClick={() => onEdit(i)}
                        className="text-[var(--color-secondary)]"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => onDelete(i)}
                        className="text-[var(--color-error)]"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <p className="text-sm text-[var(--color-overlay)] line-clamp-3 mt-1">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 text-sm text-center">
                <div>
                  <p className="text-xs text-[var(--color-overlay)]">Price</p>
                  <p className="font-medium">₹{item.price}</p>
                </div>
                <div>
                  <p className="text-xs text-[var(--color-overlay)]">
                    Discount
                  </p>
                  <p className="font-medium">
                    ₹{item.discountPrice || "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[var(--color-overlay)]">Qty</p>
                  <p className="font-medium">{item.quantity}</p>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => handleView(item)}
                  className="text-[var(--color-primary)] text-sm"
                >
                  View
                </button>
              </div>
            </div>
          );
        })}
      </div>

   
      <button
        onClick={onAdd}
        className="fixed bottom-20 right-6 z-50 md:hidden
                   bg-[var(--color-primary)]
                   text-[var(--color-white)]
                   w-14 h-14 rounded-full
                   flex items-center justify-center
                   shadow-2xl active:scale-95 transition"
        aria-label="Add Product"
      >
        <Plus size={26} />
      </button>
    </div>
  );
}
