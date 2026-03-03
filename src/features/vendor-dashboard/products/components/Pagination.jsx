import ContentWrapper from "@/components/shared/ContentWrapper";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
  page,
  totalPages,
  onPageChange,
  show = true,
}) {
  if (!show || totalPages <= 1) return null;

  return (
    <ContentWrapper>
      <div className="bg-[var(--color-white)] px-4 py-3 flex items-center justify-center gap-6 mt-2">

        {/* Page Info */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-[var(--color-black)]">
            Page
          </span>

          <span className="text-xs text-[var(--color-black)]">
            {page}
          </span>

          <span className="text-xs text-[var(--color-black)]">
            of  {totalPages}
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">

          <button
            onClick={() => onPageChange(Math.max(1, page - 1))}
            disabled={page === 1}
            className="
              h-9 w-9
              grid place-items-center
              rounded-lg border
              hover:bg-gray-50
              active:scale-95
              transition
              disabled:opacity-40 disabled:cursor-not-allowed
            "
          >
            <ChevronLeft size={16} />
          </button>

          <button
            onClick={() => onPageChange(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="
              h-9 w-9
              grid place-items-center
              rounded-lg border
              hover:bg-gray-50
              active:scale-95
              transition
              disabled:opacity-40 disabled:cursor-not-allowed
            "
          >
            <ChevronRight size={16} />
          </button>

        </div>
      </div>
    </ContentWrapper>
  );
}
