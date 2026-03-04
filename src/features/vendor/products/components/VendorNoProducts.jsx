import { PackagePlus } from "lucide-react";

const VendorNoProducts = ({ onAddProduct }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-24 px-6">
      {/* Icon */}
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
        <PackagePlus size={28} className="text-gray-600" />
      </div>

      {/* Title */}
      <h2 className="text-xl font-medium text-gray-900">No products yet</h2>

      {/* Description */}
      <p className="mt-2 max-w-md text-sm text-gray-500 leading-relaxed">
        Start by adding your first product. It will appear here once published.
      </p>

      {/* CTA */}
      <button
        onClick={onAddProduct}
        className="
          mt-6
          inline-flex
          items-center
          gap-2
          rounded-lg
          border
          border-gray-300
          bg-white
          px-5
          py-2.5
          text-sm
          font-medium
          text-gray-900
          hover:bg-gray-50
          transition
        "
      >
        <PackagePlus size={16} />
        Add product
      </button>
    </div>
  );
};

export default VendorNoProducts;
