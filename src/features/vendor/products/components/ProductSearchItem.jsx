import Spinner from "@/components/ui/Spinner";
import clsx from "clsx";
import { ChevronRight } from "lucide-react";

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
        },
      )}
    >
      <div className="flex items-start gap-3">
        <img
          src={
            product.thumbnailUrl ||
            "https://res.cloudinary.com/rpnmfe7p/image/upload/no-image.png"
          }
          alt={product.name}
          className="w-12 h-12 rounded-lg object-cover border border-[var(--color-gray)] shrink-0"
          loading="lazy"
        />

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
