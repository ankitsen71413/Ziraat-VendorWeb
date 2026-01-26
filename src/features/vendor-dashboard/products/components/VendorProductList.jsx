import { Trash2 } from "lucide-react";

export default function VendorProductList({
  products = [],
  onRemove,
  isLoading,
}) {
  if (isLoading) {
    return (
      <div className="flex justify-center py-10">
        <p className="text-gray-500">Loading products...</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500">
        No products added yet
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {products.map((product) => (
        <div
          key={product.id}
          className="flex items-center justify-between p-4 border rounded-2xl bg-white shadow-sm"
        >
          {/* LEFT */}
          <div className="flex items-center gap-4">
            {product.image && (
              <img
                src={product.image}
                alt={product.title}
                className="w-14 h-14 object-contain rounded-xl bg-gray-100 p-2"
              />
            )}

            <div>
              <p className="font-semibold text-sm">{product.title}</p>
              <p className="text-xs text-gray-500">
                ₹{product.assignedPrice} • Stock: {product.stockQuantity}
              </p>
            </div>
          </div>

          {/* REMOVE */}
          <button
            onClick={() => onRemove(product.id)}
            className="text-red-600 hover:bg-red-50 p-2 rounded-full transition"
            title="Remove product"
          >
            <Trash2 size={18} />
          </button>
        </div>
      ))}
    </div>
  );
}
