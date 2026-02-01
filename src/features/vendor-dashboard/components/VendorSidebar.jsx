import { NavLink } from "react-router-dom";
import { Package, Users, Settings, HelpCircle } from "lucide-react";
import { Dashboard } from "@mui/icons-material";

const links = [
  { name: "Products", path: "/", icon: <Package size={18} /> },
  { name: "Dashboard", path: "/dashboard", icon: <Dashboard size={18} /> },
  { name: "Settings", path: "/menu", icon: <Settings size={18} /> },
  { name: "Help", path: "/vendor/help", icon: <HelpCircle size={18} /> },
];

export default function VendorSidebar() {
  return (
    <aside className="w-64 bg-white border-r hidden lg:block">
      {/* Brand */}
      <div className="p-5 font-bold text-xl text-[var(--color-primary)]">
        Vendor Panel
      </div>

      {/* Nav */}
      <nav className="space-y-1 px-3">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `
              flex items-center gap-3 px-4 py-3 rounded-xl
              transition
              ${
                isActive
                  ? "bg-[var(--color-primary)] text-white"
                  : "text-black/70 hover:bg-black/5"
              }
              `
            }
          >
            {link.icon}
            <span>{link.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
