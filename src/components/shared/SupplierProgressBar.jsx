import React from "react";

const SupplierProgressBar = ({ percent }) => {
  return (
    <div className="w-full mt-2">

      <div className="flex justify-between mb-1">

        <span className="text-sm font-medium text-[var(--color-black)]">
          Profile Completion
        </span>
        <span className="text-sm font-semibold text-[var(--color-secondary)]">
          {percent}%
        </span>
      </div>

    
      <div className="w-full h-1 bg-[var(--color-black)] rounded-full overflow-hidden">
    
        <div
          className={`h-full rounded-full transition-all duration-500`}
          style={{
            width: `${percent}%`,
            backgroundColor: "var(--color-secondary)",
          }}
        ></div>
      </div>
    </div>
  );
};

export default SupplierProgressBar;
