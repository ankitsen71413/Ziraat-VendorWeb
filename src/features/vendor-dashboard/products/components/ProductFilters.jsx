import React, { useState } from "react";
import {
  ArrowUpDown,
  Calendar,
  List,
  Box,
  SlidersHorizontal,
} from "lucide-react";

export default function ProductFilters({
  search,
  onSearch,
  sortBy,
  onSortChange,
  reverse,
  onReverseToggle,
}) {
  const [inputValue, setInputValue] = useState(search || "");
  const [stockFilter, setStockFilter] = useState("");
  const [open, setOpen] = useState(false); // toggle advanced filters

  const sortOptions = [
    { key: "name", label: "Search", icon: List },
    { key: "createdOn", label: "Date", icon: Calendar },
    { key: "stockQuantity", label: "Stock", icon: Box },
  ];

  // Handle input change
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    if (sortBy === "name") onSearch(e.target.value);
  };

  // Render dynamic input based on sortBy
  const renderInput = () => {
    if (sortBy === "name") {
      return (
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Search product..."
          className="w-full border rounded px-3 py-2 text-sm outline-none"
        />
      );
    }

    if (sortBy === "createdOn") {
      return (
        <input
          type="date"
          className="w-full border rounded px-3 py-2 text-sm"
        />
      );
    }

    if (sortBy === "stockQuantity") {
      return (
        <select
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value)}
          className="w-full border rounded px-3 py-2 text-sm"
        >
          <option value="">All Stock</option>
          <option value="in">In Stock</option>
          <option value="out">Out of Stock</option>
        </select>
      );
    }

    return null;
  };

  return (
    <div className="w-full md:w-64 space-y-3">
      {/* 🔍 Input + Filter Icon */}
      <div className="flex items-center gap-2">
        <div className="flex-1">{renderInput()}</div>

        <button
          onClick={() => setOpen((prev) => !prev)}
          className={`p-2 rounded-lg border transition flex-shrink-0 ${
            open
              ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
              : "bg-white hover:bg-gray-100"
          }`}
          title="Filters"
        >
          <SlidersHorizontal size={18} />
        </button>
      </div>

      {/* 🎛 Advanced Filters Panel */}
      {open && (
        <div className="bg-white p-4 rounded-lg border space-y-3">
          {sortOptions.map((option) => {
            const Icon = option.icon;
            const isActive = sortBy === option.key;

            return (
              <button
                key={option.key}
                onClick={() => {
                  onSortChange(option.key); // switch input type
                  setOpen(false); // close panel after selection
                }}
                className={`flex items-center gap-2 px-3 py-2 rounded text-sm font-medium border w-full ${
                  isActive
                    ? "bg-[var(--color-primary)] text-white"
                    : "bg-white hover:bg-gray-100"
                }`}
              >
                <Icon size={16} />
                {option.label}
              </button>
            );
          })}

          {/* Sort Order */}
          <button
            onClick={onReverseToggle}
            className="flex items-center gap-2 px-3 py-2 border rounded text-sm w-full"
          >
            <ArrowUpDown size={16} />
            {reverse ? "Descending" : "Ascending"}
          </button>
        </div>
      )}
    </div>
  );
}
