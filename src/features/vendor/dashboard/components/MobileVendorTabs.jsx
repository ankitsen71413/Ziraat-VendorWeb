import { useLocation, useNavigate } from "react-router-dom";
import {
  Package2Icon,
  Menu,
  Home,
  BarChart,
  Contact,
} from "lucide-react";
import { useVendorProfileCompletion } from "@/hooks/useVendorProfileCompletion";

export default function MobileVendorTabs() {
  const navigate = useNavigate();
  const location = useLocation();

  const { allowed } = useVendorProfileCompletion();

  const tabs = [
    { label: "Home", icon: Home, path: "/" },
    { label: "Products", icon: Package2Icon, path: "/products" },

    // Show customer management for vendors with a completed profile.
    allowed && {
      label: "customers",
      icon: Contact,
      path: "/customers",
    },

    // Show Analytics for vendors with a completed profile.
    allowed && {
      label: "Analytics",
      icon: BarChart,
      path: "/dashboard",
    },

    { label: "Menu", icon: Menu, path: "/menu" },
  ].filter(Boolean); // remove false entries

  const isActive = (path) =>
    location.pathname === path ||
    (path === "/dashboard" && location.pathname.startsWith("/dashboard/"));

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 md:hidden ">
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
