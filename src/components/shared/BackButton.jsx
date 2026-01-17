import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function BackButton({
  to = "/VendorHomeScreen",
  label = "Back",
  className = "",
}) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(to)}
      className={`
        inline-flex items-center gap-2
        px-4 py-2 rounded-xl
            
        bg-[var(--color-white)]
        text-[var(--color-black)]
        text-sm font-semibold
        hover:bg-[var(--color-black-hover)]/60
        active:scale-[0.98]
        transition
        ${className}
      `}
    >
      <ArrowLeft size={18} />
      {label}
    </button>
  );
}
