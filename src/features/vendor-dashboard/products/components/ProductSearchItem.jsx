import Spinner from "@/components/ui/Spinner";
import clsx from "clsx";

const ProductSearchItem = ({ product, onSelect, disabled, isFetching }) => {
  if (isFetching) return <Spinner />;

  return (
    <div
      onClick={() => {
        if (!disabled) onSelect(product);
      }}
      className={clsx(
        "p-3 border rounded-lg flex justify-between items-center transition",
        {
          "cursor-pointer hover:bg-gray-50": !disabled,
          "cursor-not-allowed bg-gray-100 opacity-60": disabled,
        },
      )}
    >
      <div className="flex flex-col">
        <span className="font-semibold text-gray-900">{product.name}</span>

        <span className="text-sm text-gray-500">
          Stock: {product.stockQuantity ?? "-"}
        </span>

        {disabled && (
          <span className="text-xs text-red-500 mt-1">
            Already added to your products
          </span>
        )}
      </div>

      {!disabled && <span className="text-gray-400">➔</span>}
    </div>
  );
};

export default ProductSearchItem;
