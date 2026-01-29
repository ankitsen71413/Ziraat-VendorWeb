import { PencilLine, Trash2, Plus, Landmark } from "lucide-react";
import CsCard from "@/components/shared/CsCard";

export default function TableDetailsCard({
  heading,
  count = 0,
  hasData = false,
  onAdd,
  emptyActionLabel = "Add Account",
  children,
}) {
  return (
    <CsCard
      paddingVertical={1.5}
      paddingHorizontal={1.5}
      marginVertical={20}
      // borderWidth={1}
      // borderColor="var(--color-gray-200)"
      // backgroundColor="var(--color-white)"
      // className=" w-full"
    >
      {/* HEADER */}
      {/* Responsive Flex: Column on mobile, Row on sm+ */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 border-b pb-4 border-gray-100 gap-4 sm:gap-0">
        
        {/* Title & Badge Wrapper */}
        <div className="flex items-center justify-between w-full sm:w-auto gap-3">
          <h3 className="text-lg font-bold text-gray-800">
            {heading}
          </h3>
          {hasData && (
            <span className="bg-blue-50 text-blue-600 text-xs font-bold px-2.5 py-0.5 rounded-full border border-blue-100 whitespace-nowrap">
              {count} {count === 1 ? 'Account' : 'Accounts'}
            </span>
          )}
        </div>

        {/* Action Button */}
        {onAdd && (
          <button
            onClick={onAdd}
            className="flex items-center justify-center w-full sm:w-auto gap-2 px-4 py-2 text-sm font-semibold
                       bg-[var(--color-primary)] text-white rounded-lg
                       hover:opacity-90 transition active:scale-95 shadow-sm"
          >
            <Plus className="h-4 w-4" />
            {emptyActionLabel}
          </button>
        )}
      </div>

      {/* BODY */}
      {!hasData ? (
        <div className="flex flex-col items-center justify-center py-10 px-4 border-2 border-dashed border-gray-100 rounded-xl bg-gray-50/50 text-center">
          <Landmark className="h-10 w-10 text-gray-300 mb-3" />
          <p className="text-sm text-gray-500 font-medium">No accounts found</p>
          <button
            onClick={onAdd}
            className="mt-2 text-sm text-[var(--color-primary)] font-bold hover:underline"
          >
            Click here to add your first bank account
          </button>
        </div>
      ) : (
        /* Responsive Scroll Wrapper for Table */
        <div className="w-full overflow-x-auto pb-2">
          {/* Ensure table container has min-width to force scroll on small devices */}
          <div className="min-w-full inline-block align-middle">
            {children}
          </div>
        </div>
      )}
    </CsCard>
  );
}