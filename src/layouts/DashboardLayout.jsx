import React, { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "@/features/dashboard/farmer-dashboard/components/Sidebar";
import ProductManagement from "@/features/dashboard/farmer-dashboard/pages/ProductManagement";
import SalesManagement from "@/features/dashboard/farmer-dashboard/pages/SalesManagement";
import CreditManagement from "@/features/dashboard/farmer-dashboard/pages/CreditManagement";
import FeeManagement from "@/features/dashboard/farmer-dashboard/pages/FeeManagement";
import ReportAnalystic from "@/features/dashboard/farmer-dashboard/pages/ReportAnalystic";
import OffersPromotion from "@/features/dashboard/farmer-dashboard/pages/OffersPromotion";
import UserManagementPanel from "@/features/dashboard/farmer-dashboard/pages/UserManagementPanel";
import ContentWrapper from "@/components/shared/ContentWrapper";
// import VenderOnboarding from "@/features/dashboard/farmer-dashboard/pages/VenderOnboarding";
// import VendorOnboarding from "@/features/dashboard/farmer-dashboard/pages/VenderOnboarding";
import useIsMobile from "@/hooks/useInMobile";

// Pages

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(true);
  const [activeView, setActiveView] = useState("product");
  const isMobile = useIsMobile();
  const location = useLocation();

  const renderView = () => {
    switch (activeView) {
      // case "vendors":
      //   return <VenderOnboarding />;
      case "product":
        return <ProductManagement />;
      case "sales":
        return <SalesManagement />;
      case "credit":
        return <CreditManagement />;
      case "fees":
        return <FeeManagement />;
      case "analytics":
        return <ReportAnalystic />;
      case "offers":
        return <OffersPromotion />;
      case "users":
        return <UserManagementPanel />;
      default:
        return <ProductManagement />;
    }
  };

  const isNestedOfferRoute =
    location.pathname !== "/dashboard" &&
    location.pathname.startsWith("/dashboard/offers/");

  return (
    <div className="flex min-h-screen">
      <div className={!isMobile ? "mr-16" : ""}>
        <Sidebar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          activeView={activeView}
          setActiveView={setActiveView}
        />
      </div>

      <ContentWrapper>
        <main className="flex-1 overflow-y-auto">
          {isNestedOfferRoute ? <Outlet /> : renderView()}
        </main>
      </ContentWrapper>
    </div>
  );
}
