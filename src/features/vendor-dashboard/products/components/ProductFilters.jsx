import React, { useState } from "react";
import { ArrowUpDown } from "lucide-react";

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

  return (
    <div className="w-full border-b pb-3 mb-4">
      <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr_1fr_auto] gap-2 items-center">
        {/* Search */}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            onSearch(e.target.value);
          }}
          placeholder="Search products"
          className="w-full px-3 py-2 text-sm border rounded-md outline-none focus:border-[var(--color-primary)]"
        />

        {/* Sort By */}
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full px-3 py-2 text-sm border rounded-md bg-white"
        >
          <option value={nameSortKey}>Sort: Name</option>
          <option value="CreatedOn">Sort: Date</option>
          <option value="StockQuantity">Sort: Stock</option>
        </select>

        {/* Stock */}
        {/* <select
          onChange={(e) => onStockChange?.(e.target.value)}
          className="w-full px-3 py-2 text-sm border rounded-md bg-white"
        >
          <option value="">Stock: All</option>
          <option value="in">In stock</option>
          <option value="out">Out of stock</option>
        </select> */}

        {/* Date */}
        {/* <input
          type="date"
          onChange={(e) => onDateChange?.(e.target.value)}
          className="w-full px-3 py-2 text-sm border rounded-md"
        /> */}

        {/* Order */}
        <button
          onClick={onReverseToggle}
          className="px-3 py-2 border rounded-md hover:bg-[var(--color-black-hover)] transition"
          title="Toggle order"
        >
          <ArrowUpDown size={16} />
        </button>
      </div>
    </div>
  );
}
