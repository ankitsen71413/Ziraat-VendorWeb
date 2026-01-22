import React from "react";
import { Bell, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ContentWrapper from "@/components/shared/ContentWrapper";

export default function TopHeader() {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
      <ContentWrapper>
        <div className="h-16 sm:h-18 flex items-center justify-between">
          <div
            className="flex items-center gap-3 min-w-0 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <img
              src="/assets/images/ziraat.png"
              alt="Ziraat"
              className="w-9 h-9 sm:w-11 sm:h-11 object-contain shrink-0"
            />

            <div className="leading-tight min-w-0">
              <h1 className="text-sm sm:text-base font-bold text-[var(--color-primary)] truncate">
                Vendor Dashboard
              </h1>
              <p className="text-[11px] sm:text-xs text-black/60 truncate">
                Products • Orders • Customers
              </p>
            </div>
          </div>

          {/* ================= RIGHT: ACTIONS ================= */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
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

            {/* Messages */}
            <button
              aria-label="Messages"
              className="w-9 h-9 sm:w-10 sm:h-10
            flex items-center justify-center rounded-full
            hover:bg-[var(--color-primary)]/10 transition"
            >
              <Mail size={18} />
            </button>

            {/* Profile / Store */}
            <div
              className="flex items-center gap-2 pl-3 border-l border-gray-200 cursor-pointer"
              onClick={() => navigate("/vendorMenu")}
            >
              <div
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full
              bg-[var(--color-primary)] text-white
              flex items-center justify-center font-semibold"
              >
                Z
              </div>

              {/* Desktop-only store info */}
              <div className="hidden lg:block leading-tight">
                <p className="text-sm font-semibold text-black">Ziraat Store</p>
                <p className="text-xs text-black/60">Vendor Account</p>
              </div>
            </div>
          </div>
        </div>
      </ContentWrapper>
    </header>
  );
}
