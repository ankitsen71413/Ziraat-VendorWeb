import React from "react";
import { ArrowBack } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const VendorDashboardHeader = ({ title, description, onBack }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    onBack ? onBack() : navigate(-1);
  };

  return (
    <header className="sticky top-0 z-20 bg-white pt-4 pb-1">
      <div className="flex items-center h-12">
        {/* ⬅ Back */}
        <button
          onClick={handleBack}
          className="mr-2 p-2 rounded-full 
                     hover:bg-black/5 active:bg-black/10
                     lg:hidden md:hidden"
          aria-label="Back"
        >
          <ArrowBack fontSize="medium" />
        </button>

        {/* 🧾 Title */}
        <div className="flex flex-col justify-center">
          <h1 className="text-lg font-medium text-gray-900 leading-none">
            {title}
          </h1>

          {description && (
            <span className="text-xs text-gray-500 leading-tight mt-2">
              {/* {description} */}
            </span>
          )}
        </div>
      </div>
    </header>
  );
};

export default VendorDashboardHeader;
