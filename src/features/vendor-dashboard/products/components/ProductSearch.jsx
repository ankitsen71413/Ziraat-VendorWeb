import React, { useState } from "react";
import { Search, X } from "lucide-react";

export default function ProductSearch({
  search,
  onSearch,
  onAddProduct,
}) {
  const [inputValue, setInputValue] = useState(search || "");

  const handleClear = () => {
    setInputValue("");
    onSearch("");
  };

  return (
    <div className="w-full bg-[var(--color-white)] px-4 py-3 mb-4">
      <div className="flex items-center justify-end">

        {/* SEARCH INPUT */}
        <div className="relative w-full sm:w-80">

          {/* Search Icon (only when input empty) */}
          {!inputValue && (
            <Search
              size={16}
              className="absolute left-2 top-1/2 -translate-y-1/2 
                         text-[var(--color-black)]"
            />
          )}

          {/* Clear Icon (only when input has value) */}
          {inputValue && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-4 top-1/2 -translate-y-1/2
                         text-[var(--color-black)]  transition"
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
            className="w-full pr-11 pl-8 py-2.5 text-sm rounded-xl
                       border border-[var(--color-gray)]
                       focus:border-[var(--color-primary)]
                       focus:ring-1 focus:ring-[var(--color-primary)]
                       outline-none transition"
          />
        </div>

      </div>
    </div>
  );
}
