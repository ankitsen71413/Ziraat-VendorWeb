import { CheckCircle2, XCircle } from "lucide-react";
import { useEffect, useState } from "react";

export default function VendorProfileProgressBar({
  progress = 0,
  missingSections = [],
  completedSections = [],
}) {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedProgress(progress), 150);
    return () => clearTimeout(timer);
  }, [progress]);

  const allSections = [...completedSections, ...missingSections];
  const isComplete = missingSections.length === 0;

  return (
    <div className="w-full h-full bg-[var(--color-white)] rounded-xl border border-[var(--color-border)] p-5 md:p-10 shadow-sm">
      <div className="flex flex-row md:flex-row md:items-start justify-between gap-4 mb-8 md:mb-12">
        <div className="space-y-1">
          <h2 className="text-lg md:text-2xl font-semibold text-[var(--color-black)] tracking-tight">
            Finish your profile
          </h2>
          <p className="text-xs md:text-base text-[var(--color-muted-text)] font-light">
            {isComplete
              ? "Your shop is ready."
              : "Complete your profile to unlock all vendor dashboard features."}
          </p>
        </div>

        {/* Numeric Pill: Compact on mobile, Large on Desktop */}
        <div className="flex flex-col items-end shrink-0">
          <span className="text-2xl md:text-4xl font-bold text-[var(--color-black)] tabular-nums leading-none md:leading-normal">
            {Math.round(animatedProgress)}%
          </span>
          <div className="h-1 md:h-1.5 w-16 md:w-24 bg-[var(--color-muted)] rounded-full mt-2 overflow-hidden">
            <div
              className="h-full bg-[var(--color-primary)] transition-all duration-[1200ms] ease-in-out"
              style={{ width: `${animatedProgress}%` }}
            />
          </div>
        </div>
      </div>

      <hr className="border-[var(--color-border)] mb-6 md:mb-10" />

      {/* Checklist: Always 2 columns on mobile, 2 columns with larger gap on Desktop */}
      <div className="grid grid-cols-2 md:grid-cols-2 gap-x-4 md:gap-x-12 gap-y-4 md:gap-y-6">
        {allSections.map((section) => {
          const isDone = completedSections.includes(section);

          return (
            <div
              key={section}
              className="flex items-center gap-2 md:gap-4 py-1"
            >
              <div className="shrink-0">
                {isDone ? (
                  <CheckCircle2
                    className="w-4 h-4 md:w-6 md:h-6 text-[var(--color-primary)]"
                    strokeWidth={2.5}
                  />
                ) : (
                  <XCircle
                    className="w-4 h-4 md:w-6 md:h-6 text-[var(--color-secondary)]"
                    strokeWidth={2}
                  />
                )}
              </div>
              <span
                className={`text-[12px] md:text-[15px] font-medium truncate transition-colors ${
                  isDone
                    ? "text-[var(--color-black)]"
                    : "text-[var(--color-muted-text)]"
                }`}
              >
                {section
                  .toLowerCase()
                  .replace(/_/g, " ")
                  .replace(/\b\w/g, (c) => c.toUpperCase())}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
