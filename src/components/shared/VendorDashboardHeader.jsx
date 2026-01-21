import React from "react";
import logo from "/assets/images/ziraatleaf.png";

const VendorDashboardHeader = ({ title, description }) => {
  return (
    <header className="flex">
      <div className="flex items-center gap-4">

        
        <img
          src={logo}
          alt="Ziraat Logo"
          className="h-12 w-auto block lg:hidden md:hidden"
           onClick={() => navigate("/home")}
        />

        <div>
          <h1 className="text-xl font-semibold text-gray-900">
            {title}
          </h1>
          {description && (
            <p className="text-sm text-gray-500">
              {description}
            </p>
          )}
        </div>
      </div>
    </header>
  );
};

export default VendorDashboardHeader;
