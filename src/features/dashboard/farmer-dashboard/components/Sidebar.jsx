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

export default function Sidebar({
  collapsed,
  activeView,
  setActiveView,
}) {
  /* ===================== CONSTANTS ===================== */
  const SIDEBAR_WIDTH_COLLAPSED = 55;
  const SIDEBAR_WIDTH_EXPANDED = 280;
  const HEADER_OFFSET_HEIGHT = 150;
  const MOBILE_NAV_HEIGHT = 60;

  /* ===================== STATE ===================== */
  const [isMobileView, setIsMobileView] = useState(
    window.matchMedia("(max-width: 767px)").matches
  );
  const [tooltip, setTooltip] = useState(null);

  /* ===================== REFS ===================== */
  const navScrollContainerRef = useRef(null);
  const itemRefs = useRef({}); // ✅ added for auto-scroll

  /* ===================== RESPONSIVE ===================== */
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const handler = () => setIsMobileView(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const isDesktopSidebar = !isMobileView;

  /* ===================== BODY SPACE FOR MOBILE NAV ===================== */
  useEffect(() => {
    if (isMobileView) {
      document.body.style.paddingBottom = `${MOBILE_NAV_HEIGHT}px`;
    } else {
      document.body.style.paddingBottom = "";
    }
  }, [isMobileView]);

  /* ===================== TOOLTIP HANDLERS ===================== */
  const showTooltip = (e, label) => {
    if (!isDesktopSidebar) return;

    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      label,
      top: rect.top + rect.height / 2,
      left: rect.right + 12,
    });
  };

  const hideTooltip = () => setTooltip(null);

  /* ===================== NAV ITEMS ===================== */
  const sidebarNavItems = [
    { key: "vendors", label: "Vendor Onboarding", icon: <Storefront /> },
    { key: "product", label: "Product Management", icon: <Inventory2 /> },
    { key: "sales", label: "Sales Management", icon: <PointOfSale /> },
    { key: "credit", label: "Credit Management", icon: <CreditScore /> },
    { key: "fees", label: "Platform Fees", icon: <Percent /> },
    { key: "analytics", label: "Analytics", icon: <Analytics /> },
    { key: "offers", label: "Offers", icon: <LocalOffer /> },
    // { key: "users", label: "Users & Roles", icon: <ManageAccounts /> },
  ];

  /* ===================== RENDER ===================== */
  return createPortal(
    <>
      <aside
        className={`fixed bg-white z-[10001] transition-all duration-300
          ${
            isDesktopSidebar
              ? "left-0 border-r border-gray-200"
              : "left-0 right-0 bottom-0"
          }
        `}
        style={
          isDesktopSidebar
            ? {
                top: HEADER_OFFSET_HEIGHT,
                height: `calc(100vh - ${HEADER_OFFSET_HEIGHT}px)`,
                width: collapsed
                  ? SIDEBAR_WIDTH_COLLAPSED
                  : SIDEBAR_WIDTH_EXPANDED,
              }
            : {
                height: MOBILE_NAV_HEIGHT,
                bottom: 0,
                left: 0,
                right: 0,
              }
        }
      >
        <nav
          ref={navScrollContainerRef}
          className={
            isDesktopSidebar
              ? "flex flex-col gap-1 mt-4 px-3 overflow-y-auto"
              : "flex items-center h-full px-3 gap-6 overflow-x-auto overflow-y-hidden"
          }
        >
          {sidebarNavItems.map((item) => {
            const isActive = activeView === item.key;

            return (
              <button
                key={item.key}
                ref={(el) => (itemRefs.current[item.key] = el)} // ✅ added
                onClick={() => {
                  setActiveView(item.key);

                  // ✅ AUTO SCROLL ON MOBILE
                  if (!isDesktopSidebar && itemRefs.current[item.key]) {
                    itemRefs.current[item.key].scrollIntoView({
                      behavior: "smooth",
                      inline: "center",
                      block: "nearest",
                    });
                  }
                }}
                onMouseEnter={(e) => showTooltip(e, item.label)}
                onMouseLeave={hideTooltip}
                className={
                  isDesktopSidebar
                    ? `flex items-center justify-center px-3 py-2 rounded-full transition-colors
                       ${isActive ? "text-primary" : ""}`
                    : `flex flex-col items-center justify-center min-w-[64px]
                       ${isActive ? "text-primary" : ""}`
                }
              >
                <span className="text-xl">{item.icon}</span>

                {!isDesktopSidebar && isActive && (
                  <span className="h-[2px] w-10 bg-primary mt-1 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* ===================== TOOLTIP ===================== */}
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
    document.body
  );
}
