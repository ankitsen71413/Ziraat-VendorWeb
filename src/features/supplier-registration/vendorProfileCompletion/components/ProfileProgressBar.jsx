import { CheckCircle2, Circle, LayoutDashboard } from "lucide-react";
import { useEffect, useState } from "react";

export default function ProfileProgressBar({
  progress,
  missingSections,
  completedSections,
}) {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setAnimatedProgress(progress), 50);
    return () => clearTimeout(t);
  }, [progress]);

  const allSections = [...completedSections, ...missingSections];

  return (
    <div
      className="
    w-full bg-white rounded-2xl h-full
     md:p-6 lg:p-8
  "
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div>
          <h3 className="text-base md:text-lg lg:text-xl  text-gray-800">
            Setup Progress
          </h3>
          <p className="text-xs md:text-sm text-gray-500">
            Complete your profile to unlock features
          </p>
        </div>

        <div className="text-right">
          <span className="text-xl md:text-3xl lg:text-3xl font-black text-green-600">
            {progress}%
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div
        className="
      h-2 md:h-2.5 lg:h-3
      w-full bg-gray-100 rounded-full overflow-hidden
      mb-6 md:mb-8 shadow-inner
    "
      >
        <div
          className="
          h-full bg-gradient-to-r from-green-400 to-emerald-600
          transition-all duration-1000 ease-out
          shadow-[0_0_10px_rgba(34,197,94,0.2)]
        "
          style={{ width: `${animatedProgress}%` }}
        />
      </div>

      {/* Checklist Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
        {allSections.map((section) => {
          const isCompleted = completedSections.includes(section);

          return (
            <div
              key={section}
              className={`
              flex items-center gap-2 md:gap-3
              p-2 md:p-3
              rounded-lg md:rounded-xl
              border transition-all
              ${
                isCompleted
                  ? "bg-green-50 border-green-100 text-[var(--color-primary)] font-semibold"
                  : "bg-white border-gray-100 text-[var(--color-black)] opacity-75"
              }
            `}
            >
              {isCompleted ? (
                <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
              ) : (
                <Circle className="w-4 h-4 md:w-5 md:h-5 text-gray-200" />
              )}

              <span
                className="
              text-[10px] md:text-xs
               uppercase tracking-wide
            "
              >
                {section}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
