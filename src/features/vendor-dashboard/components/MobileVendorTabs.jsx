import { useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package2Icon,
  Users,
  Menu,
  UserCog,
  Home,
  ShoppingBag,
  Settings,
  Package,
  User,
} from "lucide-react";

export default function MobileVendorTabs() {
  const navigate = useNavigate();
  const location = useLocation();
  const tabs = [
    { label: "Home", icon: Home, path: "/" },
    { label: "Products", icon: Package2Icon, path: "/products" },
    // { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { label: "Profile", icon: User, path: "/supplier-profile" },
    { label: "Menu", icon: Menu, path: "/menu" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 md:hidden">
      <div className="flex items-center justify-around h-16">
        {tabs.map(({ label, icon: Icon, path }) => (
          <button
            key={path}
            onClick={() => navigate(path)}
            className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition ${
              isActive(path) ? "text-[var(--color-primary)]" : "text-black/60"
            }`}
          >
            <Icon size={22} />
            <span className="text-[11px] font-semibold leading-none">
              {label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
