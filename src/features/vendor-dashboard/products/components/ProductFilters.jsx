import React, { useState } from "react";
import { ArrowUpDown, Search, X } from "lucide-react";

export default function ProductFilters({
  search,
  onSearch,
  sortBy,
  onSortChange,
  reverse,
  onReverseToggle,
  onStockChange,
  onDateChange,
  nameSortKey = "Name",
}) {
  const [inputValue, setInputValue] = useState(search || "");

  const handleClear = () => {
    setInputValue("");
    onSearch("");
  };

  return (
    <div className="w-full bg-[var(--color-white)] md:p-4">
      <div
        className="
          grid
          grid-cols-[1fr_auto_auto]  
          md:grid-cols-[1.5fr_1fr_auto]
          gap-2 md:gap-3
          items-center
        "
      >
        {/* Search */}
        <div className="relative">

          {/* Search Icon (only when empty) */}
          {!inputValue && (
            <Search
              size={12}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-black)]"
            />
          )}

          {/* Clear Icon */}
          {inputValue && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 -translate-y-1/2
                         text-[var(--color-black)]  transition"
            >
              <X size={14} />
            </button>
          )}

          <input
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              onSearch(e.target.value);
            }}
            placeholder="Search products..."
            className="
              w-full
              pl-9 pr-9 py-2
              text-xs
              border border-[var(--color-gray)]
              rounded-xl
              outline-none
              focus:ring-2
              focus:ring-[var(--color-primary)]/20
              focus:border-[var(--color-primary)]
              transition
            "
          />
        </div>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="
            w-[110px] md:w-full
            px-2 py-2
            text-sm
            border border-[var(--color-gray)]
            rounded-xl
            bg-[var(--color-white)]
            focus:ring-2
            focus:ring-[var(--color-primary)]/20
            focus:border-[var(--color-primary)]
            transition
          "
        >
          <option value={nameSortKey}>Name</option>
          <option value="CreatedOn">Date</option>
          <option value="StockQuantity">Stock</option>
        </select>

        {/* Order Toggle */}
        <button
          onClick={onReverseToggle}
          title="Toggle order"
          className="
            flex items-center justify-center
            w-10 h-10
            border border-[var(--color-gray)]
            rounded-xl
            text-[var(--color-black)]
            active:scale-95
            transition
          "
        >
          <ArrowUpDown
            size={16}
            className={`transition-transform ${
              reverse ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>
    </div>
  );
}
