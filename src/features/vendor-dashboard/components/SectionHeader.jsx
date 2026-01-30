import useIsMobile from "@/hooks/useInMobile";
import React from "react";

export default function SectionHeader({
  title,
  description,
  icon,
  onIconClick,
}) {
  const isMobile = useIsMobile();

  // ❌ Do not render on desktop/tablet
  if (!isMobile) return null;

  return (
    <div className="flex items-center justify-between py-4 bg-[var(--color-primary)]/10 rounded-2xl shadow-sm">
      {/* Left: Title & Description */}
      <div>
        <h2 className="text-base font-bold text-[var(--color-primary)]">
          {title}
        </h2>
        {description && (
          <p className="text-xs text-[var(--color-black)]/60 mt-0.5">
            {description}
          </p>
        )}
      </div>

      {/* Right: Icon Button */}
      {icon && (
        <button
          onClick={onIconClick}
          className="flex items-center gap-2 px-4 py-2 rounded-xl
            bg-[var(--color-primary)] text-[var(--color-white)]
            hover:bg-[var(--color-primary-hover)]
            transition-shadow shadow-sm"
        >
          {icon}
        </button>
      )}
    </div>
  );
}
