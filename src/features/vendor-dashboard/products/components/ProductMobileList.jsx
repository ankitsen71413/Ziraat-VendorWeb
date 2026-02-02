import { Trash2, Pencil } from "lucide-react";

export default function ProductMobileList({ products = [], onRemove, onEdit }) {
  return (
    <div className="lg:hidden space-y-4">
      {products.map((p) => (
        <div
          key={p.id}
          className="
            bg-white
            border border-gray-200
            rounded-2xl
            p-4
            shadow-sm
            space-y-4
            active:scale-[0.99]
            transition
          "
        >
          {/* TOP */}
          <div className="flex items-start gap-3">
            {/* INFO */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">
                {p.productName}
              </p>

              <div className="flex items-center gap-2 text-xs mt-1">
                <span className="font-semibold text-gray-900">
                  ₹{p.assignedPrice}
                </span>
                <span className="text-gray-400">•</span>
                <span
                  className={`font-medium ${
                    p.stockQuantity > 0
                      ? "text-gray-600"
                      : "text-red-600"
                  }`}
                >
                  Stock {p.stockQuantity}
                </span>
              </div>
            </div>

            {/* STATUS */}
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold
                ${
                  p.isActive
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-600"
                }
              `}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  p.isActive ? "bg-green-600" : "bg-red-500"
                }`}
              />
              {p.isActive ? "Active" : "Inactive"}
            </span>
          </div>

          {/* META */}
          <div className="flex items-center justify-between text-[11px] text-gray-500">
            <span>Product ID #{p.productId}</span>
            <span>{new Date(p.createdOn).toLocaleDateString()}</span>
          </div>

          {/* ACTIONS */}
          <div className="flex gap-3 pt-1">
            <button
              onClick={() => onEdit(p)}
              className="
                flex-1
                flex items-center justify-center gap-2
                py-2.5
                rounded-xl
                border border-gray-300
                text-gray-700
                font-medium
                hover:bg-gray-50
                active:scale-95
                transition
              "
            >
              <Pencil size={15} />
              Edit
            </button>

            <button
              onClick={() => onRemove(p)}
              className="
                flex-1
                flex items-center justify-center gap-2
                py-2.5
                rounded-xl
                border border-red-200
                text-red-600
                font-medium
                hover:bg-red-50
                active:scale-95
                transition
              "
            >
              <Trash2 size={15} />
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
