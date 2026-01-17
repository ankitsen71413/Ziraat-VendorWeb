import React, { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import {
  Storefront,
  Inventory2,
  PointOfSale,
  CreditScore,
  Percent,
  LocalShipping,
  NotificationsActive,
  Analytics,
  LocalOffer,
  ManageAccounts,
} from "@mui/icons-material";
import logo from "/assets/images/ziraatleaf.png";

export default function Sidebar({ collapsed, setCollapsed }) {
  const navigate = useNavigate();
  const sidebarRef = useRef(null);

  const SIDEBAR_COLLAPSED = 72;
  const SIDEBAR_EXPANDED = 280;
  const CONTENT_GAP = 16;

  const [isDesktop, setIsDesktop] = useState(
    window.matchMedia("(min-width: 1024px)").matches
  );
  const [isMobile, setIsMobile] = useState(
    window.matchMedia("(max-width: 767px)").matches
  );
  const [tooltip, setTooltip] = useState(null);

  /* 🔁 Screen resize */
  useEffect(() => {
    const desktopMq = window.matchMedia("(min-width: 1024px)");
    const mobileMq = window.matchMedia("(max-width: 767px)");

    const handler = () => {
      setIsDesktop(desktopMq.matches);
      setIsMobile(mobileMq.matches);
    };

    handler();
    desktopMq.addEventListener("change", handler);
    mobileMq.addEventListener("change", handler);

    return () => {
      desktopMq.removeEventListener("change", handler);
      mobileMq.removeEventListener("change", handler);
    };
  }, []);

  const isSidebarLayout = !isMobile; // desktop + tablet

  const navItems = [
    { label: "Vendor Onboarding", icon: <Storefront />, to: "/dashboard/orchard" },
    { label: "Product Management", icon: <Inventory2 />, to: "/dashboard/weather" },
    { label: "Sales Management", icon: <PointOfSale />, to: "/dashboard/soil" },
    { label: "Credit Management", icon: <CreditScore />, to: "/dashboard/pest" },
    { label: "Platform Fees", icon: <Percent />, to: "/dashboard/resources" },
    { label: "Logistics", icon: <LocalShipping />, to: "/dashboard/financial" },
    { label: "Notifications", icon: <NotificationsActive />, to: "/dashboard/knowledge" },
    { label: "Analytics", icon: <Analytics />, to: "/dashboard/alerts" },
    { label: "Offers", icon: <LocalOffer />, to: "/dashboard/offers" },
    { label: "Users & Roles", icon: <ManageAccounts />, to: "/dashboard/user-management" },
  ];

  /* 🧱 Layout padding */
  useEffect(() => {
    const root = document.getElementById("root");
    if (!root) return;

    root.style.transition = "padding-left 0.3s ease";

    if (isSidebarLayout) {
      const width = collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_EXPANDED;
      root.style.paddingLeft = `${width + CONTENT_GAP}px`;
      root.style.paddingBottom = "0px";
    } else {
      root.style.paddingLeft = "0px";
      root.style.paddingBottom = "px";
    }

    return () => {
      root.style.paddingLeft = "0px";
      root.style.paddingBottom = "0px";
    };
  }, [collapsed, isSidebarLayout]);

  /* 🏷 Tooltip */
  const showTooltip = (e, label) => {
    if (!collapsed || !isSidebarLayout) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      label,
      top: rect.top + rect.height / 2,
      left: rect.right + 12,
    });
  };

  const hideTooltip = () => setTooltip(null);

  return createPortal(
    <>
      <aside
        ref={sidebarRef}
        className={`fixed bg-white z-[10001] transition-all duration-300 ease-out
          ${
            isSidebarLayout
              ? "top-0 left-0 h-full"
              : "bottom-0 left-0 w-full px-2"
          }
        `}
        style={
          isSidebarLayout
            ? { width: collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_EXPANDED }
            : { height: "60px" }
        }
      >
        {/* 🟢 Logo → Desktop + Tablet */}
        {isSidebarLayout && (
          <div className="flex items-center justify-center py-5 px-3">
            <img
              src={logo}
              alt="Logo"
              className="h-8 cursor-pointer"
              onClick={() => navigate("/home")}
            />
          </div>
        )}

        {/* 📜 Navigation */}
        <nav
          className={`no-scrollbar ${
            isSidebarLayout
              ? "flex flex-col gap-1 mt-2 px-2 overflow-y-auto"
              : "flex items-center gap-3 px-2 py-1 overflow-x-auto"
          }`}
          style={
            isSidebarLayout
              ? { maxHeight: "calc(100vh - 72px)" }
              : { height: "100%" }
          }
        >
          {navItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.to}
              onMouseEnter={(e) => showTooltip(e, item.label)}
              onMouseLeave={hideTooltip}
              className={({ isActive }) =>
                isSidebarLayout
                  ? `flex items-center ${
                      collapsed ? "justify-center" : "justify-start"
                    } px-3 py-2 rounded-full transition-colors
                    ${isActive ? "bg-black/10" : "hover:bg-black/5"}`
                  : `flex flex-col items-center justify-center min-w-[52px]
                    px-2 py-1 rounded-xl transition-colors
                    ${isActive ? "bg-black/10" : "hover:bg-black/5"}`
              }
            >
              <span className="text-xl">{item.icon}</span>

              {isSidebarLayout && !collapsed && (
                <span className="ml-4 text-sm font-medium whitespace-nowrap">
                  {item.label}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* 🏷 Tooltip */}
      {tooltip &&
        createPortal(
          <div
            className="fixed px-3 py-1 text-sm bg-black text-white
                       rounded-md shadow-lg whitespace-nowrap
                       pointer-events-none z-[10002]"
            style={{
              top: tooltip.top,
              left: tooltip.left,
              transform: "translateY(-50%)",
            }}
          >
            {tooltip.label}
          </div>,
          document.body
        )}
    </>,
    document.getElementById("sidebar-root")
  );
}
