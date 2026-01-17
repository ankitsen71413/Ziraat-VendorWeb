import { PencilLine, Trash2, Plus } from "lucide-react";
import CsCard from "@/components/shared/CsCard";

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
    <CsCard
      paddingVertical={1.25}
      paddingHorizontal={1.25}
      marginVertical={15}
      borderWidth={0.5}
      borderColor="var(--color-gray)"
      backgroundColor="var(--color-white)"
    >
      {/* MAIN HEADER */}
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-base font-semibold text-[var(--color-black)]">
          {heading}
        </h3>

        <div className="flex gap-2">
          {onEdit && (
            <button
              onClick={onEdit}
              className="p-2 rounded-lg text-[var(--color-secondary)] hover:bg-[var(--color-gray)] transition"
            >
              <PencilLine className="h-4 w-4" />
            </button>
          )}

          {onDelete && (
            <button
              onClick={onDelete}
              className="p-2 rounded-lg text-[var(--color-error)] hover:bg-[var(--color-error)]/10 transition"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* EMPTY STATE */}
      {isEmpty ? (
        <button
          onClick={onAdd}
          className="flex items-center gap-2 text-sm font-medium text-[var(--color-primary)] hover:underline"
        >
          <Plus className="h-4 w-4" />
          {emptyActionLabel}
        </button>
      ) : (
        /* SUB CARDS GRID */
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {items.map((item) => (
            // <CsCard
            //   key={item.title}
            //   paddingVertical={1}
            //   paddingHorizontal={1}
            //   borderWidth={0.25}
            //   borderColor="var(--color-gray)"
            //   backgroundColor="var(--color-white)"
            // >
              <div className="flex items-start gap-3 pb-8">
                {/* Icon */}
                <div className="w-10 h-10 rounded-xl bg-[var(--color-secondary)] flex items-center justify-center shrink-0">
                  {item.icon}
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-[var(--color-black)]/60 uppercase tracking-wide">
                    {item.title}
                  </p>
                  <p className="text-sm font-semibold text-[var(--color-black)] break-words">
                    {item.value ?? "—"}
                  </p>
                </div>
              </div>
            // </CsCard>
          ))}
        </div>
      )}
    </CsCard>
  );
}
