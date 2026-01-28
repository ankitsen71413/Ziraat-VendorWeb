import React from "react";
import { Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ContentWrapper from "@/components/shared/ContentWrapper";
import SecondarySearchBar from "@/components/shared/SecondarySearchBar";

export default function TopHeader() {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
      <ContentWrapper>
        <div className="h-16 sm:h-18 flex items-center justify-between">
          {/* Logo and title */}

          <div
            className="flex items-center gap-3 min-w-0 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <img
              src="/assets/images/ziraat.png"
              alt="Ziraat"
              className="w-9 h-9 sm:w-11 sm:h-11 object-contain shrink-0"
            />
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              {/* Title */}
              <div className="leading-tight min-w-0">
                <h1 className="text-sm sm:text-base font-bold text-[var(--color-primary)] truncate">
                  Vendor Dashboard
                </h1>
              </div>


            </div>
          </div>
          <div className="w-full sm:w-auto">
            <SecondarySearchBar
              placeholder="Search products, customers..."
              onSearch={(value) => {
                console.log("Search value:", value);
                // 🔹 call API / filter logic here
              }}
            />
          </div>



          {/* Notifications */}
          <button
            aria-label="Notifications"
            className="relative w-9 h-9 sm:w-10 sm:h-10
            flex items-center justify-center rounded-full
            hover:bg-[var(--color-primary)]/10 transition"
          >
            <Bell size={18} />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500" />
          </button>
        </div>
      </ContentWrapper>
    </header>
  );
}
