import {
  CheckCircle2,
  Circle,
  AlertCircle,
  ArrowRight,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function VendorProfileProgressBar({
  progress = 0,
  missingSections = [],
  completedSections = [],
}) {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedProgress(progress), 200);
    return () => clearTimeout(timer);
  }, [progress]);

  const allSections = [...completedSections, ...missingSections];
  const isComplete = progress === 100;

  const size = 100;
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (animatedProgress / 100) * circumference;

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="p-6 md:p-8">
        <div className="flex flex-row items-center justify-between gap-4 mb-6 md:mb-10">
          <div className="space-y-1">
            <h2 className="text-lg md:text-2xl font-bold text-slate-900 leading-tight">
              {isComplete ? "Profile Verified" : "Shop Setup"}
            </h2>
            <p className="text-[12px] md:text-base text-slate-500 font-medium leading-tight">
              {isComplete
                ? "Your shop is optimized."
                : `${missingSections.length} steps left`}
            </p>
          </div>

          <div className="relative flex items-center justify-center shrink-0">
            <svg
              viewBox={`0 0 ${size} ${size}`}
              className="w-16 h-16 md:w-24 md:h-24 transform -rotate-90"
            >
              <circle
                cx="50%"
                cy="50%"
                r={radius}
                className="stroke-slate-100"
                strokeWidth="6"
                fill="transparent"
              />
              <circle
                cx="50%"
                cy="50%"
                r={radius}
                style={{
                  strokeDashoffset,
                  stroke: isComplete ? "#10b981" : "var(--color-secondary)",
                }}
                className={`transition-all duration-1000 ease-out }`}
                strokeWidth="6"
                strokeDasharray={circumference}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <span className="absolute text-sm md:text-xl font-black text-slate-800">
              {Math.round(animatedProgress)}%
            </span>
          </div>
        </div>

        {/* Checklist Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
          {allSections.map((section) => {
            const isDone = completedSections.includes(section);
            const formattedName = section
              .toLowerCase()
              .replace(/_/g, " ")
              .replace(/\b\w/g, (c) => c.toUpperCase());

            return (
              <div
                key={section}
                className={`flex items-center justify-between p-3 rounded-xl border transition-all duration-200 ${"bg-emerald-50/40 border-emerald-100"}`}
              >
                <div className="flex items-center gap-3">
                  {isDone ? (
                    <div className="bg-emerald-500 rounded-full p-0.5">
                      <CheckCircle2
                        className="w-4 h-4 text-white"
                        strokeWidth={3}
                      />
                    </div>
                  ) : (
                    <XCircle
                      className="w-5 h-5 text-[var(--color-error)]"
                      strokeWidth={2}
                    />
                  )}
                  <span
                    className={`text-sm font-semibold ${isDone ? "text-slate-800" : "text-slate-500"}`}
                  >
                    {formattedName}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle Footer CTA */}
      {!isComplete && (
        <div className=" p-4 text-center">
          <p className="text-xs font-medium text-[var(--color-secondary)]">
            Pro Tip: Profiles with 100% completion receive 2x more inquiries.
          </p>
        </div>
      )}
    </div>
  );
}
