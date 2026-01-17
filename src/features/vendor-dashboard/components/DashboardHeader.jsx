import React from "react";
import { Bell, Mail, Menu } from "lucide-react";

export default function TopHeader({ onMenuClick }) {
  return (
    <header
      className="h-14 sm:h-16 
      border-b border-[var(--color-primary)]
      flex items-center justify-between px-3 sm:px-6
      sticky top-0 z-30 bg-[var(--color-white)]"
    >
      {/* Left: Hamburger (mobile only) */}
      <button
        onClick={onMenuClick}
        className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg
        hover:bg-[var(--color-primary)]/10 transition"
      >
        <Menu size={20} />
      </button>

      {/* Right section */}
      <div className="flex items-center gap-3 sm:gap-4 ml-auto">
        {/* Notification */}
        <button className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-[var(--color-primary)]/10">
          <Bell size={18} />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[var(--color-secondary)]" />
        </button>

        {/* Messages */}
        <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[var(--color-primary)]/10">
          <Mail size={18} />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-2 sm:gap-3 pl-3 sm:pl-4 border-l border-[var(--color-gray)]">
          <div className="w-9 h-9 rounded-full bg-[var(--color-primary)] text-[var(--color-white)] flex items-center justify-center font-semibold">
            V
          </div>

          {/* Hide text on small screens */}
          <div className="hidden sm:block leading-tight">
            <p className="text-sm font-medium text-[var(--color-black)]">
              Vendor Admin
            </p>
            <p className="text-xs text-[var(--color-black)]">
              Vendor Account
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

