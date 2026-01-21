import TopHeader from "@/features/vendor-dashboard/components/DashboardHeader";
import MobileVendorTabs from "@/features/vendor-dashboard/components/MobileVendorTabs";
import { Outlet } from "react-router-dom";

export default function VendorLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* <TopHeader /> */}

      {/* Content */}
      <main className="flex-1 pb-20">
        <Outlet />
      </main>

      {/* Mobile-only tabs */}
      <MobileVendorTabs />
    </div>
  );
}
