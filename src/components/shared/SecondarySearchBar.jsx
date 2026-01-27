import { Search } from "lucide-react";
import React, { useState } from "react";
import CsCard from "./CsCard"


function SecondarySearchBar({
  className = "",
  placeholder = "Search…",
  onSearch,
  defaultValue = "",
}) {
  const [query, setQuery] = useState(defaultValue);

  const canSearch = query.trim().length > 0;

  const handleSearch = () => {
    if (onSearch && canSearch) {
      onSearch(query.trim());
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className={`w-full ${className}`}>
      <CsCard
        paddingHorizontal={1}
        paddingVertical={0.75}
        borderWidth={1}
        borderRadius={999}
        className="transition-shadow duration-200 hover:shadow-md"
      >
        <div
          className="flex items-center gap-2 rounded-full
          focus-within:ring-2 focus-within:ring-[var(--color-secondary)]
          transition"
        >
          {/* INPUT */}
          <label htmlFor="secondary-search" className="sr-only">
            Search
          </label>

          <input
            id="secondary-search"
            type="text"
            placeholder={placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent px-3 py-2.5 text-sm sm:text-base
            text-[var(--color-black)]
            placeholder:text-[var(--color-black)]/40
            focus:outline-none"
          />

          {/* BUTTON */}
          <button
            onClick={handleSearch}
            disabled={!canSearch}
            aria-label="Search"
            className="
              h-9 w-9 sm:h-10 sm:w-10
              flex items-center justify-center
              rounded-full
              bg-[var(--color-secondary)]
              text-[var(--color-white)]
              shadow-sm
              transition-all
              hover:bg-[var(--color-secondary-hover)]
              disabled:opacity-40
              disabled:cursor-not-allowed
            "
          >
            <Search className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>
      </CsCard>
    </div>
  );
}

export default SecondarySearchBar;
