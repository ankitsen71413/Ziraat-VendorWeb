import { Plus, Landmark } from "lucide-react";

export default function TableDetailsCard({
  heading,
  count = null, // Changed default to null to check if it's explicitly passed
  hasData = false,
  onAdd,
  itemName = "Item",
  itemNamePlural = "Items",
  emptyTitle = "No data found",
  emptySubtitle = "Get started by adding your first item",
  emptyActionLabel = "Add Item",
  emptyIcon: EmptyIcon = Landmark,
  children,
}) {
  const canAdd = onAdd && emptyActionLabel && emptyActionLabel.trim() !== "";
  
  // New helper: Only show badge if count is explicitly a number and we have data
  const showBadge = hasData && typeof count === 'number';

  return (
    <div className="bg-white rounded-2xl p-5 transition-all duration-300">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-5 gap-3">
        <div className="flex items-center gap-3">
          {heading && (
            <h3 className="text-lg font-semibold text-gray-800 tracking-tight">
              {heading}
            </h3>
          )}

          {/* ✅ CONDITIONALLY RENDER BADGE ONLY IF COUNT IS PROVIDED */}
          {showBadge && (
            <span className="bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 text-xs px-3 py-1 rounded-full font-medium shadow-sm">
              {count} {count === 1 ? itemName : itemNamePlural}
            </span>
          )}
        </div>

    {hasData && emptyActionLabel && (
  emptyActionLabel === "All licences added" ? (
    <p className="text-xs font-semibold text-gray-500">
      {emptyActionLabel}
    </p>
  ) : canAdd && (
    <button
      onClick={onAdd}
      className="flex items-center gap-2 px-4 py-2 text-sm font-medium
                 bg-[var(--color-primary)] text-white rounded-lg
                 shadow-sm hover:shadow-md hover:opacity-95
                 transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-primary)]"
    >
      <Plus className="h-4 w-4" />
      {emptyActionLabel}
    </button>
  )
)}
      </div>

      {/* BODY */}
      {!hasData ? (
        <div className="flex flex-col items-center justify-center py-8 min-h-[140px] text-center border border-dashed border-gray-200 rounded-xl bg-gray-50/40">
          <div className="bg-white p-2.5 rounded-full shadow-sm mb-2">
            <EmptyIcon className="h-5 w-5 text-gray-400" />
          </div>

          <p className="text-sm font-semibold text-gray-700">
            {emptyTitle}
          </p>

          <p className="text-xs text-gray-500 mt-1 max-w-xs">
            {emptySubtitle}
          </p>

          {canAdd && (
            <button
              onClick={onAdd}
              className="mt-3 text-sm font-medium text-[var(--color-primary)]
                         hover:underline underline-offset-4 transition"
            >
              {emptyActionLabel}
            </button>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-100">
          {children}
        </div>
      )}
    </div>
  );
}