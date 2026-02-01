import { Remove, RemoveCircle } from "@mui/icons-material";
import { Trash2, Pencil, Slash, Cross } from "lucide-react";

const FALLBACK_IMAGE = "/assets/images/no-image.png";

export default function ProductTable({ products = [], onRemove, onEdit }) {
  return (
    <div className="hidden lg:block bg-white border rounded-2xl overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-[#fafafa] border-b">
          <tr className="text-left text-gray-500">
            <th className="px-5 py-3">Product</th>
            <th className="px-5 py-3">Price</th>
            <th className="px-5 py-3">Stock</th>
            <th className="px-5 py-3">Status</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border-b last:border-b-0">
              <td className="px-5 py-4">
                <div className="flex items-center gap-4">
                  <img
                    src={p.image || FALLBACK_IMAGE}
                    className="h-10 w-10 rounded-lg border object-cover"
                  />
                  <div>
                    <p className="font-medium">{p.productName}</p>
                    <p className="text-xs text-gray-500">
                      Product ID #{p.productId}
                    </p>
                  </div>
                </div>
              </td>

              <td className="px-5 py-4">₹{p.assignedPrice}</td>
              <td className="px-5 py-4">{p.stockQuantity}</td>

              {/* STATUS BADGE */}
              <td className="px-5 py-4">
                <span
                  className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold
                    ${
                      p.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                    }
                  `}
                >
                  {p.isActive ? "Active" : "Inactive"}
                </span>
              </td>

              {/* ACTIONS */}
              <td className="px-5 py-4 text-right">
                <div className="inline-flex gap-2">
                  <button
                    onClick={() => onEdit(p)}
                    className="p-2 border rounded-lg hover:bg-gray-50"
                    title="Edit"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    onClick={() => onRemove(p)}
                    className="p-2 border border-red-500 text-red-600 rounded-lg hover:bg-red-50"
                    title="Remove"
                  >
                    <RemoveCircle size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
