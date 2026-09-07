import React, { useEffect, useState } from "react";
import { Search, X } from "lucide-react";

export default function ProductFilters({
  search,
  onSearch,
  brand,
  onBrandChange,
  category,
  onCategoryChange,
  sortBy,
  onSortChange,
  brands = [],
  categories = [],
  sortOptions = [],
  resetTrigger,
}) {
  const [inputValue, setInputValue] = useState(search || "");

  useEffect(() => {
    setInputValue("");
    onSearch("");
    onBrandChange("");
    onCategoryChange("");
    onSortChange("");
  }, [resetTrigger]);

  const handleClear = () => {
    setInputValue("");
    onSearch("");
  };

  return (
    <div className="w-full bg-[var(--color-white)] md:py-4 space-y-2 md:space-y-3">
      {/* Search */}
      <div className="relative w-full">
        {!inputValue && (
          <Search
            size={16}
            className="absolute left-2 top-1/2 -translate-y-1/2 text-[var(--color-black)]"
          />
        )}

        {inputValue && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-black)] transition"
          >
            <X size={16} />
          </button>
        )}

        <input
          type="text"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            onSearch(e.target.value);
          }}
          placeholder="Search products…"
          className={`
            w-full py-2.5 text-sm rounded-xl
            border border-[var(--color-gray)]
            focus:border-black/50
            focus:ring-0
            outline-none transition
            ${inputValue ? "pl-2 pr-11" : "pl-8 pr-4"}
          `}
        />
      </div>

      {/* Brand / Category / Sort */}
      <div className="grid grid-cols-3 gap-2 md:gap-3">
        <select
          value={brand}
          onChange={(e) => onBrandChange(e.target.value)}
          className="
            w-full px-2 py-2.5 text-sm
            border border-[var(--color-gray)]
            rounded-xl
            bg-[var(--color-white)]
            outline-none transition
          "
        >
          <option value="">All Brands</option>
          {brands.map((b) => (
            <option key={b.id} value={b.slug}>
              {b.name} ({b.count})
            </option>
          ))}
        </select>

        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="
            w-full px-2 py-2.5 text-sm
            border border-[var(--color-gray)]
            rounded-xl
            bg-[var(--color-white)]
            outline-none transition
          "
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name} ({c.count})
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
