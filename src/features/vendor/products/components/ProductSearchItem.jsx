import Spinner from "@/components/ui/Spinner";
import clsx from "clsx";
import { ChevronRight, Package } from "lucide-react";

const ProductSearchItem = ({ product, onSelect, disabled, isFetching }) => {
  if (isFetching)
    return (
      <div className="flex justify-center py-6">
        <Spinner />
      </div>
    );

  return (
    <div
      onClick={() => {
        if (!disabled) onSelect(product);
      }}
      className={clsx(
        "group p-4 border rounded-xl flex justify-between items-center transition-all duration-200",
        {
          "cursor-pointer hover:bg-[var(--color-primary-light)] hover:border-[var(--color-primary)] hover:shadow-sm":
            !disabled,
          "cursor-not-allowed bg-[var(--color-white)] opacity-60": disabled,
        }
      )}
    >
      {/* Left Content */}
      <div className="flex items-start gap-3">

      

        {/* Text */}
        <div className="flex flex-col">
          <span className="font-medium  text-[var(--color-black)] leading-tight">
            {product.name}
          </span>

          {!disabled && (
            <span className="text-xs  text-[var(--color-black)]">
              Click to assign this product
            </span>
          )}

          {disabled && (
            <span className="text-xs text-[var(--color-error)] mt-1">
              Already added to your products
            </span>
          )}
        </div>
      </div>

      {/* Right Arrow */}
      {!disabled && (
        <ChevronRight
          size={18}
          className=" text-[var(--color-black)] group-hover:text-[var(--color-primary)] transition"
        />
      )}
    </div>
  );
};

export default ProductSearchItem;
