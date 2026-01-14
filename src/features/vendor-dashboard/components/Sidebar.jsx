import {
  LayoutDashboard,
  Users,
  Package,
  Settings,
  HelpCircle,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Sidebar({ open, setOpen }) {
  return (
    <>
      {/* Overlay (mobile only) */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static top-0 left-0 z-50 h-full w-56
        bg-[var(--color-white)] border-r border-[var(--color-gray)]
        transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-6">
          <p className="text-lg uppercase font-semibold text-[var(--color-primary)]">
            Vendor Home
          </p>

          <button className="lg:hidden" onClick={() => setOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 space-y-6">
          {/* Dashboard (Active) */}
          <div
            className="relative flex items-center gap-3 px-4 py-3 rounded-xl
            bg-[var(--color-primary)] text-[var(--color-white)] shadow-sm cursor-pointer"
          >
            <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[var(--color-secondary)]" />
            <LayoutDashboard size={18} />
            <span className="text-sm font-medium">Dashboard</span>
          </div>

          {/* Customers */}
          <div
            className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer
            text-[var(--color-black)] hover:bg-[var(--color-primary)]/10 transition"
          >
            <Users size={18} className="text-[var(--color-primary)]" />
            <span className="text-sm font-medium">Customers</span>
          </div>

          {/* Products */}
          <Link
            to={"/vendor-products"}
            className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer
            text-[var(--color-black)] hover:bg-[var(--color-primary)]/10 transition"
          >
            <Package size={18} className="text-[var(--color-primary)]" />
            <span className="text-sm font-medium">Products</span>
          </Link>

          {/* Settings */}
          <div
            className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer
            text-[var(--color-black)] hover:bg-[var(--color-primary)]/10 transition"
          >
            <Settings size={18} className="text-[var(--color-primary)]" />
            <span className="text-sm font-medium">Settings</span>
          </div>

          {/* Help Centre */}
          <div
            className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer
            text-[var(--color-black)] hover:bg-[var(--color-primary)]/10 transition"
          >
            <HelpCircle size={18} className="text-[var(--color-primary)]" />
            <span className="text-sm font-medium">Help Centre</span>
          </div>
        </nav>
      </aside>
    </>
  );
}
