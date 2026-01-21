// this is mobile vendor tabs component
import { useLocation, useNavigate } from "react-router-dom";
import { Home, Package, Package2Icon, Users, Menu } from "lucide-react";

export default function MobileVendorTabs() {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { label: "Home", icon: <Home size={20} />, path: "/" },
    { label: "All", icon: <Package size={20} />, path: "/AllProductList" },
    { label: "My", icon: <Package2Icon size={20} />, path: "/AddedProducts" },
    { label: "Users", icon: <Users size={20} />, path: "/VendorCustomerList" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--color-white)] border-t border-[var(--color-gray)] md:hidden">
      <div className="grid grid-cols-5 items-center px-2 py-2">
        {tabs.map((tab) => (
          <button
            key={tab.path}
            onClick={() => navigate(tab.path)}
            className={`flex flex-col items-center justify-center gap-1 py-2 rounded-xl transition
              ${
                isActive(tab.path)
                  ? "text-[var(--color-primary)]"
                  : "text-[var(--color-black)]/60"
              }
            `}
          >
            {tab.icon}
            <span className="text-[11px] font-semibold">{tab.label}</span>
          </button>
        ))}

        {/* ✅ MENU SCREEN OPEN */}
        <button
          onClick={() => navigate("/vendorMenu")}
          className={`flex flex-col items-center justify-center gap-1 py-2 rounded-xl transition
            ${
              isActive("/vendorMenu")
                ? "text-[var(--color-primary)]"
                : "text-[var(--color-black)]/60"
            }
          `}
        >
          <Menu size={20} />
          <span className="text-[11px] font-semibold">Menu</span>
        </button>
      </div>
    </div>
  );
}
