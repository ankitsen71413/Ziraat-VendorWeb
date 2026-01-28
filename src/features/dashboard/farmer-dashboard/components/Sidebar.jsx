import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Storefront,
  Inventory2,
  PointOfSale,
  CreditScore,
  Percent,
  Analytics,
  LocalOffer,
  ManageAccounts,
} from "@mui/icons-material";
import logo from "/assets/images/ziraatleaf.png";
import { useNavigate } from "react-router-dom";

export default function Sidebar({ collapsed, activeView, setActiveView }) {
  const sidebarRef = useRef(null);
  const navItemRefs = useRef({});
  const navigate = useNavigate();

  const SIDEBAR_COLLAPSED = 72;
  const SIDEBAR_EXPANDED = 280;
  const CONTENT_GAP = 16;

  const [isMobile, setIsMobile] = useState(
    window.matchMedia("(max-width: 767px)").matches
  );

  const [tooltip, setTooltip] = useState(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const handler = () => setIsMobile(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const isSidebarLayout = !isMobile;
  const isWideMobile =
    isMobile && window.innerWidth >= 533 && window.innerWidth <= 747;

  useEffect(() => {
    document.body.style.overflowX = "hidden";
    return () => {
      document.body.style.overflowX = "";
    };
  }, []);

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
      root.style.paddingBottom = "60px";
    }

    return () => {
      root.style.paddingLeft = "0px";
      root.style.paddingBottom = "0px";
    };
  }, [collapsed, isSidebarLayout]);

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

  const navItems = [
    { key: "vendors", label: "Vendor Onboarding", icon: <Storefront /> },
    { key: "product", label: "Product Management", icon: <Inventory2 /> },
    { key: "sales", label: "Sales Management", icon: <PointOfSale /> },
    { key: "credit", label: "Credit Management", icon: <CreditScore /> },
    { key: "fees", label: "Platform Fees", icon: <Percent /> },
    { key: "analytics", label: "Analytics", icon: <Analytics /> },
    { key: "offers", label: "Offers", icon: <LocalOffer /> },
    { key: "users", label: "Users & Roles", icon: <ManageAccounts /> },
  ];

  useEffect(() => {
    const activeEl = navItemRefs.current[activeView];
    if (activeEl) {
      activeEl.scrollIntoView({
        behavior: "smooth",
        block: isSidebarLayout ? "nearest" : "center",
        inline: isSidebarLayout ? "nearest" : "center",
      });
    }
  }, [activeView, isSidebarLayout]);

  return createPortal(
    <>
      <aside
        ref={sidebarRef}
        className={`fixed bg-white z-[10001] transition-all duration-300 ease-out
          ${isSidebarLayout ? "top-0 left-0 h-full" : "bottom-0 left-0 w-full"}`}
        style={
          isSidebarLayout
            ? { width: collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_EXPANDED }
            : { height: "60px" }
        }
      >
        {isSidebarLayout && (
          <div className="flex items-center justify-center py-5 px-3">
            <img
              src={logo}
              alt="Logo"
              className="h-8 cursor-pointer"
              onClick={() => navigate("/")}
            />
          </div>
        )}

        <nav
          className={`no-scrollbar ${
            isSidebarLayout
              ? "flex flex-col gap-6 mt-1 px-2 overflow-y-auto"
              : "flex items-center px-3 h-full overflow-x-auto gap-5"
          }`}
        >
          {navItems.map((item) => (
            <button
              key={item.key}
              ref={(el) => (navItemRefs.current[item.key] = el)}
              onClick={() => setActiveView(item.key)}
              onMouseEnter={(e) => showTooltip(e, item.label)}
              onMouseLeave={hideTooltip}
              className={
                isSidebarLayout
                  ? `flex items-center ${
                      collapsed ? "justify-center" : "justify-start"
                    } px-3 py-2 rounded-full transition-colors
                    hover:bg-black/5`
                  : `flex flex-col items-center justify-center
                    min-w-[64px] py-2 relative`
              }
            >
              
              <div className="flex flex-col items-center gap-2">
                <span
                  className={`${
                    isSidebarLayout
                      ? "text-xl"
                      : isWideMobile
                      ? "text-lg"
                      : "text-xl"
                  } ${
                    activeView === item.key
                      ? "text-black"
                      : "text-black"
                  }`}
                >
                  {item.icon}
                </span>

               
                {!isSidebarLayout && activeView === item.key && (
                  <span className="h-[2px] w-12 rounded-full bg-primary" />
                )}
              </div>
            </button>
          ))}
        </nav>
      </aside>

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
