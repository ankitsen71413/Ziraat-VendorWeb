import React from "react";
import ArrowBack from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";

const VendorDashboardHeader = ({ title = "Back", description, onBack }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    onBack ? onBack() : navigate(-1);
  };

  return (
    <header className="sticky top-0 z-20 bg-white pt-0 pb-2">
      <div className="flex items-start h-auto">
        {/* ⬅ Back + Title */}
        <button
          onClick={handleBack}
          className="mr-2 mt-1 rounded-full 
                     hover:bg-black/5 active:bg-black/10
                     lg:hidden md:hidden"
          aria-label="Back"
        >
          <ArrowBack fontSize="medium" />
        </button>

        {/* 🧾 Title + Description */}
        <div className="flex flex-col">
          <h1 className="text-lg font-medium text-black leading-tight">
            {title}
          </h1>

          {description && (
            <span className="text-xs text-gray-500 mt-1 leading-snug">
              {description}
            </span>
          )}
        </div>
      </div>
    </header>
  );
};

export default VendorDashboardHeader;
