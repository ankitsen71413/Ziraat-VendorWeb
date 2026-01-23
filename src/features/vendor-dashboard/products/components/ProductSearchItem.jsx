import Spinner from "@/components/ui/Spinner";

const ProductSearchItem = ({ product, onSelect, isFetching }) => {
  if (isFetching) return <Spinner />;
  return (
    <div
      className="p-3 border rounded-lg flex justify-between items-center cursor-pointer hover:bg-gray-50 transition"
      onClick={() => onSelect(product)}
    >
      <div className="flex flex-col">
        <span className="font-semibold text-gray-900">{product.name}</span>
        <span className="text-sm text-gray-500">
          Price: {product.price ? `$${product.price}` : "N/A"} | Stock:{" "}
          {product.quantity || "-"}
        </span>
        <span className="text-xs text-gray-400">
          Category: {product.category || "-"}
        </span>
      </div>
      <span className="text-gray-400">➔</span>
    </div>
  );
};

export default ProductSearchItem;
