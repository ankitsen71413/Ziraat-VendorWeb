import SearchBar from "@/components/shared/SearchBar";
import Spinner from "@/components/ui/Spinner";
import { ArrowUpDown } from "lucide-react";

export default function ProductFilters({
  search,
  onSearch,
  sortBy,
  onSortChange,
  reverse,
  onReverseToggle,
  isFetching,
}) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
      {/* Search */}
      <div className="relative w-full md:w-[280px]">
        <SearchBar
          placeholder="Search products"
          value={search}
          onSearch={onSearch}
        />

        {isFetching && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-primary">
            <Spinner size="sm" />
          </div>
        )}
      </div>

      {/* Sort */}
      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="border rounded-lg px-3 py-2 text-sm text-primary bg-white"
      >
        <option value="createdOn">Newest</option>
        <option value="name">Name</option>
        <option value="stockQuantity">Stock</option>
      </select>

      {/* Reverse */}
      <button
        onClick={onReverseToggle}
        className="flex items-center gap-1 text-sm text-primary border rounded-lg px-3 py-2"
      >
        <ArrowUpDown size={14} />
        {reverse ? "Desc" : "Asc"}
      </button>
    </div>
  );
}
