import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
  page,
  totalPages,
  onPageChange,
  show = true,
}) {
  if (!show || totalPages <= 1) return null;
  console.log(totalPages, "tttttt");

  return (
    <div className="bg-white border rounded-2xl p-4 flex justify-between items-center">
      <span className="text-sm text-gray-500">
        Page {page} of {totalPages}
      </span>

      <div className="flex gap-2">
        <button
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page === 1}
          className="p-2 border rounded-lg disabled:opacity-50"
        >
          <ChevronLeft size={16} />
        </button>

        <button
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page === totalPages}
          className="p-2 border rounded-lg disabled:opacity-50"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
