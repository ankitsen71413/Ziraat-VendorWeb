import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function MenuItem({ icon: Icon, label, path, danger }) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(path)}
      className={`w-full flex items-center justify-between py-2 rounded-xl
        transition text-left
        ${danger ? "text-[var(--color-error)]" : "text-[var(--color-black)]"}
        hover:bg-[var(--color-black-hover)]
      `}
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-9 h-9 rounded-full flex items-center justify-center
            ${
              danger
                ? "bg-[var(--color-error)]/10"
                : "bg-[var(--color-primary)]/10"
            }
          `}
        >
          <Icon
            size={18}
            className={
              danger
                ? "text-[var(--color-error)]"
                : "text-[var(--color-primary)]"
            }
          />
        </div>
        <span className="text-sm font-medium">{label}</span>
      </div>

      <ChevronRight size={18} className="text-[var(--color-black)]/40" />
    </button>
  );
}
