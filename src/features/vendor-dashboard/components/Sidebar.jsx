import { useState } from "react";
import { Users, Package, Settings, HelpCircle, X } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Sidebar({ open, setOpen }) {
  const [hovered, setHovered] = useState(null);

  const linkClass = (tab) => ({ isActive }) => {
    const disableActive = hovered && hovered !== tab;

    return `group relative flex items-center gap-3 px-4 py-3 rounded-2xl cursor-pointer transition-all duration-200
    ${
      isActive && !disableActive
        ? "bg-[var(--color-primary)] text-[var(--color-white)] shadow-md"
        : "text-[var(--color-black)] hover:bg-[var(--color-primary)] hover:text-[var(--color-white)]"
    }`;
  };

  const activeBar = (tab) => ({ isActive }) => {
    const disableActive = hovered && hovered !== tab;

    return `absolute left-0 top-2 bottom-2 w-1 rounded-r-full transition
    ${
      isActive && !disableActive
        ? "bg-[var(--color-secondary)]"
        : "bg-transparent group-hover:bg-[var(--color-secondary)]"
    }`;
  };

  return (
    <>
    
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-60
        bg-[var(--color-white)] border-r border-[var(--color-gray)]
        transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >
        {/* ===== HEADER / LOGO (CENTERED) ===== */}
        <div className="px-4 py-5 border-b border-[var(--color-gray)]">
          <div className="relative flex items-center justify-center">
            {/* Logo */}
            <div
              className="h-12 w-16  flex items-center justify-center overflow-hidden"
            >
              <img
                src="/assets/images/ziraat.jpeg"
                alt="Logo"
               
              />
            </div>

            {/* Close Button */}
            <button
              className="absolute right-0 lg:hidden"
              onClick={() => setOpen(false)}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* ===== NAV ===== */}
        <nav className="px-3 py-6 space-y-2">
          {/* Customers */}
          <NavLink
            to="/AllProductList"
            className={linkClass("products")}
            onMouseEnter={() => setHovered("products")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setOpen(false)}
          >
            <span className={activeBar("products")} />
            <Package size={18} className="text-current" />
            <span className="text-sm font-medium">All Products</span>
          </NavLink>
          

          {/* Products */}
          <NavLink
            to="/AddedProducts"
            className={linkClass("products")}
            onMouseEnter={() => setHovered("products")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setOpen(false)}
          >
            <span className={activeBar("products")} />
            <Package size={18} className="text-current" />
            <span className="text-sm font-medium">My Products</span>
          </NavLink>
           <NavLink
            to="/VendorCustomerList"
            className={linkClass("customers")}
            onMouseEnter={() => setHovered("customers")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setOpen(false)}
          >
            <span className={activeBar("customers")} />
            <Users size={18} className="text-current" />
            <span className="text-sm font-medium">Customers List's</span>
          </NavLink>
          {/* Settings */}
          <NavLink
            to="/vendorSettings"
            className={linkClass("settings")}
            onMouseEnter={() => setHovered("settings")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setOpen(false)}
          >
            <span className={activeBar("settings")} />
            <Settings size={18} className="text-current" />
            <span className="text-sm font-medium">Settings & Support</span>
          </NavLink>

          {/* Help */}
          <NavLink
            to="/help"
            className={linkClass("help")}
            onMouseEnter={() => setHovered("help")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setOpen(false)}
          >
            <span className={activeBar("help")} />
            <HelpCircle size={18} className="text-current" />
            <span className="text-sm font-medium">Help Centre</span>
          </NavLink>
        </nav>

        {/* ===== BOTTOM SUPPORT BOX ===== */}
        <div className="absolute bottom-4 left-3 right-3">
          <div className="rounded-2xl border border-[var(--color-gray)] bg-[var(--color-black-hover)] p-4">
            <p className="text-sm font-semibold text-[var(--color-black)]">
              Need help?
            </p>
            <p className="text-xs text-[var(--color-black)] mt-1">
              Contact support anytime for quick assistance.
            </p>

            <NavLink
              to="/help"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex w-full justify-center rounded-xl bg-[var(--color-primary)]
              px-4 py-2 text-sm font-semibold text-[var(--color-white)]
              hover:bg-[var(--color-primary-hover)] transition"
            >
              Get Support
            </NavLink>
          </div>
        </div>
      </aside>
    </>
  );
}
