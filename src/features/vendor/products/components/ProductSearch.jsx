import React, { useState } from "react";
import { Search, X } from "lucide-react";

export default function ProductSearch({ search, onSearch }) {
  const [inputValue, setInputValue] = useState(search || "");

  const handleClear = () => {
    setInputValue("");
    onSearch("");
  };

  return (
    <div className="w-full bg-[var(--color-white)] py-3 mb-4">
      <div className="flex justify-end">
        <div
          className="
            flex items-center w-full sm:w-80
            border border-[var(--color-gray)]
            rounded-xl px-3 py-2.5
            focus-within:border-black/50
            transition
          "
        >
          {/* Left Search Icon */}
          {!inputValue && (
            <Search
              size={16}
              className="mr-2 text-[var(--color-black)] shrink-0"
            />
          )}

          {/* Input */}
          <input
            type="text"
            value={inputValue}
            maxLength={30}
            onChange={(e) => {
              const value = e.target.value.slice(0, 30);
              setInputValue(value);
              onSearch(value);
            }}
            placeholder="Search products…"
            className="
              flex-1 text-sm outline-none bg-transparent
            "
          />

          {/* Clear Icon */}
          {inputValue && (
            <button
              type="button"
              onClick={handleClear}
              className="ml-2 text-[var(--color-black)] transition"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
