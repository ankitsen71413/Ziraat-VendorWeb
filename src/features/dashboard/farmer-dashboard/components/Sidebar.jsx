import React, { useRef, useState } from "react";
import { createPortal } from "react-dom";
// import Storefront from "@mui/icons-material/Storefront";
import Inventory2 from "@mui/icons-material/Inventory2";
import PointOfSale from "@mui/icons-material/PointOfSale";
import CreditScore from "@mui/icons-material/CreditScore";
import Percent from "@mui/icons-material/Percent";
import Analytics from "@mui/icons-material/Analytics";
import LocalOffer from "@mui/icons-material/LocalOffer";
import Storefront from "@mui/icons-material/Storefront";
import useIsMobile from "@/hooks/useInMobile";

export default function Sidebar({ collapsed, activeView, setActiveView }) {
  /* ===================== CONSTANTS ===================== */
  const SIDEBAR_WIDTH_COLLAPSED = 55;
  const SIDEBAR_WIDTH_EXPANDED = 280;
  const HEADER_OFFSET_HEIGHT = 150;
  const MOBILE_NAV_HEIGHT = 60;

  /* ===================== HOOK ===================== */
  const isMobile = useIsMobile();
  const isDesktopSidebar = !isMobile;

  /* ===================== STATE ===================== */
  const [tooltip, setTooltip] = useState(null);

  /* ===================== REFS ===================== */
  const itemRefs = useRef({});

  /* ===================== NAV ITEMS ===================== */
  const sidebarNavItems = [
    // { key: "vendors", label: "Vendor Onboarding", icon: <Storefront /> },
    { key: "product", label: "Product Management", icon: <Inventory2 /> },
    { key: "sales", label: "Sales Management", icon: <PointOfSale /> },
    { key: "credit", label: "Credit Management", icon: <CreditScore /> },
    { key: "fees", label: "Platform Fees", icon: <Percent /> },
    { key: "analytics", label: "Analytics", icon: <Analytics /> },
    // { key: "offers", label: "Offers", icon: <LocalOffer /> },
  ];

  /* ===================== TOOLTIP ===================== */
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

  /* ===================== RENDER ===================== */
  return createPortal(
    <>
      <aside
        className={`fixed bg-white z-[10001] transition-all duration-300
          ${isDesktopSidebar ? "left-0 border border-gray-200" : "left-0 right-0 bottom-0"}
        `}
        style={
          isDesktopSidebar
            ? {
                top: HEADER_OFFSET_HEIGHT,
                width: collapsed
                  ? SIDEBAR_WIDTH_COLLAPSED
                  : SIDEBAR_WIDTH_EXPANDED,
              }
            : {
                height: MOBILE_NAV_HEIGHT,
              }
        }
      >
        <nav
          className={
            isDesktopSidebar
              ? "flex flex-col gap-2"
              : "flex items-center h-full px-3 gap-6 overflow-x-auto"
          }
        >
          {sidebarNavItems.map((item) => {
            const isActive = activeView === item.key;

            return (
              <button
                key={item.key}
                ref={(el) => (itemRefs.current[item.key] = el)}
                onClick={() => {
                  setActiveView(item.key);

                  if (!isDesktopSidebar && itemRefs.current[item.key]) {
                    itemRefs.current[item.key].scrollIntoView({
                      behavior: "smooth",
                      inline: "center",
                    });
                  }
                }}
                onMouseEnter={(e) => showTooltip(e, item.label)}
                onMouseLeave={hideTooltip}
                className={
                  isDesktopSidebar
                    ? `flex items-center justify-center px-3 py-2 rounded-full
                       ${isActive ? "text-[var(--color-secondary)]" : "text-gray-600"}`
                    : `flex flex-col items-center justify-center min-w-[64px]
                       ${isActive ? "text-[var(--color-secondary)]" : "text-gray-600"}`
                }
              >
                <span className="text-xl">{item.icon}</span>

                {!isDesktopSidebar && isActive && (
                  <span className="h-[2px] w-10 bg-[var(--color-secondary)] mt-1 rounded-full" />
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
            className="fixed px-3 py-1 text-sm bg-black text-white rounded-md shadow-lg
                       pointer-events-none z-[10002] whitespace-nowrap"
            style={{
              top: tooltip.top,
              left: tooltip.left,
              transform: "translateY(-50%)",
            }}
          >
            {tooltip.label}
          </div>,
          document.body,
        )}
    </>,
    document.body,
  );
}
