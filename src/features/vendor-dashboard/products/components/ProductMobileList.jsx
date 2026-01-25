const FALLBACK_IMAGE = "/assets/images/no-image.png";

export default function ProductMobileList({ products, onAdd }) {
  return (
    <div className="lg:hidden space-y-3">
      {products.map((p) => (
        <div key={p.id} className="bg-white border rounded-xl p-4">
          {/* Top row */}
          <div className="flex items-center gap-3">
            <img
              src={p.image || FALLBACK_IMAGE}
              alt={p.name}
              className="h-12 w-12 rounded-md border object-cover"
            />

            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {p.name}
              </p>
              <p className="text-xs text-gray-500">ID #{p.id}</p>
            </div>

            <span
              className={`text-xs font-medium ${
                p.isPublished ? "text-green-600" : "text-gray-400"
              }`}
            >
              {p.isPublished ? "Published" : "Draft"}
            </span>
          </div>

          {/* Bottom row */}
          <div className="mt-3 flex items-center justify-between">
            <p className="text-xs text-gray-500">
              Stock:{" "}
              <span className="font-medium text-gray-900">
                {p.stockQuantity ?? "-"}
              </span>
            </p>

            <button
              onClick={() => onAdd(p)}
              className="px-3 py-1.5 text-sm border rounded-lg
                         hover:bg-gray-50"
            >
              Add
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
