
import { useState } from "react";
import { Users, Package, Settings, HelpCircle, X } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Sidebar({ open, setOpen }) {
  const [hovered, setHovered] = useState(null);

  const linkClass = (tab) => ({ isActive }) => {
    const disableActive = hovered && hovered !== tab;

    return `group flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition
    ${
      isActive && !disableActive
        ? "bg-[var(--color-primary)] text-[var(--color-white)]"
        : "text-[var(--color-black)] hover:bg-[var(--color-primary)] hover:text-[var(--color-white)]"
    }`;
  };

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
        className={`fixed top-0 left-0 z-50 h-screen w-56
        bg-[var(--color-white)] border-r border-[var(--color-gray)]
        transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-6 border-b border-[var(--color-gray)]">
          <img className="h-14" src="/assets/images/ziraat.jpeg" alt="Logo" />

          <button className="lg:hidden" onClick={() => setOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="px-3 py-6 space-y-2">
          <NavLink
            to="/VendorHomeScreen"
            className={linkClass("customers")}
            onMouseEnter={() => setHovered("customers")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setOpen(false)}
          >
            <Users size={18} className="text-current" />
            <span className="text-sm font-medium">Customers</span>
          </NavLink>

          <NavLink
            to="/vendor-products"
            className={linkClass("products")}
            onMouseEnter={() => setHovered("products")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setOpen(false)}
          >
            <Package size={18} className="text-current" />
            <span className="text-sm font-medium">Products</span>
          </NavLink>

          <NavLink
            to="/vendorSettings"
            className={linkClass("settings")}
            onMouseEnter={() => setHovered("settings")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setOpen(false)}
          >
            <Settings size={18} className="text-current" />
            <span className="text-sm font-medium">Settings & Support</span>
          </NavLink>

          <NavLink
            to="/help"
            className={linkClass("help")}
            onMouseEnter={() => setHovered("help")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setOpen(false)}
          >
            <HelpCircle size={18} className="text-current" />
            <span className="text-sm font-medium">Help Centre</span>
          </NavLink>
        </nav>
      </aside>
    </>
  );
}
