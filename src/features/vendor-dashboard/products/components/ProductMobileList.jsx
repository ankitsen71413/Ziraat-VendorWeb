import { Trash2, Pencil } from "lucide-react";

const FALLBACK_IMAGE = "/assets/images/no-image.png";

export default function ProductMobileList({ products = [], onRemove, onEdit }) {
  console.log(products, "products....ofof");

  return (
    <div className="lg:hidden space-y-3">
      {products.map((p) => (
        <div key={p.id} className="bg-white border rounded-xl p-4 space-y-4">
          {/* TOP */}
          <div className="flex items-center gap-3">
            <img
              src={p.image || FALLBACK_IMAGE}
              className="h-12 w-12 rounded-md border object-cover"
            />

            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{p.productName}</p>
              <p className="text-xs text-gray-500">
                ₹{p.assignedPrice} • Stock {p.stockQuantity}
              </p>
            </div>

            {/* STATUS BADGE */}
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-semibold
                ${
                  p.isActive
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-600"
                }
              `}
            >
              {p.isActive ? "Active" : "Inactive"}
            </span>
          </div>

          {/* ACTIONS */}
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(p)}
              className="flex-1 flex items-center justify-center gap-2 border rounded-lg py-2"
            >
              <Pencil size={16} /> Edit
            </button>

            <button
              onClick={() => onRemove(p)}
              className="flex-1 flex items-center justify-center gap-2
                         border border-red-500 text-red-600 rounded-lg py-2"
            >
              <Trash2 size={16} /> Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
