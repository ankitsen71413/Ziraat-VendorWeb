import { NavLink, useNavigate } from "react-router-dom";
import { Package, Settings, HelpCircle, Bell, Menu, Home } from "lucide-react";
import { Dashboard } from "@mui/icons-material";
import { useState } from "react";
import VendorDropdownPanel from "./VendorDropdownPanel";
import ContentWrapper from "@/components/shared/ContentWrapper";

export default function VendorTopHeader() {
  const [open, setOpen] = useState(false);

  const vendorLinks = [
    { name: "Home", path: "/", icon: <Home size={18} /> },
    { name: "Products", path: "/products", icon: <Package size={18} /> },
    {
      name: "Analytics",
      path: "/dashboard",
      icon: <Dashboard fontSize="small" />,
    },
    { name: "Aboutus", path: "/about-us", icon: <HelpCircle size={18} /> },
  ];

  const userName = "Vendor";
  const userInitial = userName.charAt(0).toUpperCase();
  const navigate = useNavigate();
  return (
    <div className="mt-2">
      <ContentWrapper>
        <header
          className="hidden md:flex items-center justify-between h-16 "
          style={{
            backgroundColor: "var(--color-white)",
            borderColor: "var(--color-gray)",
          }}
        >
          <div
            className="w-180 h-full rounded-xl overflow-hidden"
            onClick={() => navigate("/")}
          >
            <img
              src="/assets/images/ziraat.jpeg" // 👈 update path if needed
              alt="Vendor Logo"
              className="w-full h-full object-contain"
            />
          </div>

          {/* CENTER: Navigation */}
          <nav className="hidden lg:flex items-center gap-2">
            {vendorLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition"
                style={({ isActive }) => ({
                  backgroundColor: isActive
                    ? "var(--color-primary)"
                    : "transparent",
                  color: isActive ? "var(--color-white)" : "var(--color-black)",
                })}
              >
                {link.icon}
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* RIGHT: Actions */}
          <div className="flex items-center gap-3">
            {/* Notifications */}
            <button
              className="relative p-2 rounded-lg"
              style={{ backgroundColor: "var(--color-black-hover)" }}
            >
              <Bell size={18} />
              <span
                className="absolute -top-1 -right-1 w-4 h-4 text-xs flex items-center justify-center rounded-full text-white"
                style={{ backgroundColor: "var(--color-secondary)" }}
              >
                3
              </span>
            </button>

            {/* MENU + DROPDOWN */}
            <div className="relative">
              <button
                onClick={() => setOpen((prev) => !prev)}
                className="border rounded-2xl px-3 py-1.5 flex items-center gap-2 bg-[var(--color-black-hover)]"
              >
                <Menu size={18} />

                {/* User Initial */}
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    backgroundColor: "var(--color-secondary)",
                    color: "var(--color-white)",
                  }}
                >
                  {userInitial}
                </div>
              </button>

              {/* Dropdown */}
              <div className="absolute right-0 top-full mt-2 z-50">
                <VendorDropdownPanel
                  open={open}
                  onClose={() => setOpen(false)}
                />
              </div>
            </div>
          </div>
        </header>
      </ContentWrapper>
    </div>
  );
}
