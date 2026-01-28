import React from "react";
import { PieChart } from "lucide-react"; // Dashboard icon
import { useNavigate } from "react-router-dom";
import { Dashboard } from "@mui/icons-material";

export default function VendorMenuHeader() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between py-4 bg-[var(--color-primary)]/10 rounded-2xl shadow-sm">
      {/* Header Title */}
      <div>
        <h2 className="text-base font-bold text-[var(--color-primary)]">
          Vendor Menu
        </h2>
        <p className="text-xs text-[var(--color-black)]/60 mt-0.5">
          Quick access to support and settings
        </p>
      </div>

      {/* Dashboard Button */}
      {/* <button
        onClick={() => navigate("/dashboard/weather")}
        className="flex items-center gap-2 px-4 py-2 rounded-xl
          bg-[var(--color-primary)] text-[var(--color-white)]
          hover:bg-[var(--color-primary-hover)] transition-shadow shadow-sm"
      >
        <Dashboard size={18} />
        <span className="text-sm font-semibold">Dashboard</span>
      </button> */}
    </div>
  );
}
