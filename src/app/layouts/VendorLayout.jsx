import { Outlet } from "react-router-dom";
import MobileVendorTabs from "@/features/vendor-dashboard/components/MobileVendorTabs";
import VendorSidebar from "@/features/vendor-dashboard/components/VendorSidebar";
import VendorTopHeader from "@/features/vendor-dashboard/components/VendorTopHeader";
import useIsMobile from "@/hooks/useInMobile";
import SectionHeader from "@/features/vendor-dashboard/components/SectionHeader";

export default function VendorLayout() {
  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen flex bg-[var(--color-black-hover)]/20">
      {/* {!isMobile && <VendorSidebar />} */}

      <div className="flex-1 flex flex-col">
        {!isMobile && <VendorTopHeader />}

        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>

        {isMobile && <MobileVendorTabs />}
      </div>
    </div>
  );
}
