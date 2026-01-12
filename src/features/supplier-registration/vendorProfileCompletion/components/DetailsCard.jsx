import { PencilLine, Plus, Trash2 } from "lucide-react";

export default function DetailsCard({
  heading,
  items = [],
  onEdit,
  onDelete,
  onAdd,
  emptyActionLabel = "Add Details",
}) {
  const isEmpty = items.length === 0;

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-gray-900">
          {heading}
        </h3>

        {!isEmpty && (
          <div className="flex items-center gap-2">
            {onEdit && (
              <button
                type="button"
                onClick={onEdit}
                className="p-2 rounded-lg hover:bg-gray-100 text-primary transition"
              >
                <PencilLine size={18} />
              </button>
            )}

            {onDelete && (
              <button
                type="button"
                onClick={onDelete}
                className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition"
              >
                <Trash2 size={18} />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Empty State */}
      {isEmpty ? (
        <button
          type="button"
          onClick={onAdd}
          className="flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <Plus size={16} />
          {emptyActionLabel}
        </button>
      ) : (
        /* Content Rows */
        <div className="flex flex-col divide-y divide-gray-100">
          {items.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-4 py-4"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                {item.icon}
              </div>

              {/* Text */}
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  {item.title}
                </p>
                <p className="text-sm text-gray-600 break-words">
                  {item.value ?? "—"}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
