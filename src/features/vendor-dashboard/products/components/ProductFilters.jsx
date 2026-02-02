import React, { useState } from "react";
import { Search, Plus } from "lucide-react";

export default function ProductFilters({
  search,
  onSearch,
  onAddProduct, // ✅ parent controls modal
}) {
  const [inputValue, setInputValue] = useState(search || "");

  return (
    <div className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 mb-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">

        {/* SEARCH INPUT */}
        <div className="relative w-full sm:w-80">
          <Search
            size={16}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              onSearch(e.target.value);
            }}
            placeholder="Search products…"
            className="w-full pr-11 pl-4 py-2.5 text-sm rounded-xl
                       border border-gray-200 bg-gray-50
                       focus:bg-white focus:border-[var(--color-primary)]
                       focus:ring-1 focus:ring-[var(--color-primary)]
                       outline-none transition"
          />
        </div>

       

      </div>
    </div>
  );
}
