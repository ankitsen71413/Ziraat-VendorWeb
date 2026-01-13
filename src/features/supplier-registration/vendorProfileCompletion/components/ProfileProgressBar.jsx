import { CheckCircle2, Circle, LayoutDashboard } from "lucide-react";
import { useEffect, useState } from "react";

export default function ProfileProgressBar({ progress, missingSections, completedSections }) {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setAnimatedProgress(progress), 50);
    return () => clearTimeout(t);
  }, [progress]);

  const allSections = [...completedSections, ...missingSections];

  return (
    <div className="w-full bg-white rounded-2xl border border-gray-100 p-8 shadow-sm h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-800">Setup Progress</h3>
          <p className="text-sm text-gray-500">Complete your profile to unlock features</p>
        </div>
        <div className="text-right">
          <span className="text-3xl font-black text-green-600">{progress}%</span>
        </div>
      </div>

      {/* Modern Progress Bar */}
      <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden mb-8 shadow-inner">
        <div
          className="h-full bg-gradient-to-r from-green-400 to-emerald-600 transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(34,197,94,0.2)]"
          style={{ width: `${animatedProgress}%` }}
        />
      </div>

      {/* Checklist Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {allSections.map((section) => {
          const isCompleted = completedSections.includes(section);
          return (
            <div 
              key={section} 
              className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                isCompleted 
                ? "bg-green-50/50 border-green-100 text-green-700" 
                : "bg-white border-gray-100 text-gray-400 opacity-75"
              }`}
            >
              {isCompleted ? (
                <CheckCircle2 size={18} className="text-green-600" />
              ) : (
                <Circle size={18} className="text-gray-200" />
              )}
              <span className="text-xs font-bold uppercase tracking-wide">{section}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}