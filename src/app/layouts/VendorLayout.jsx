import { Outlet } from "react-router-dom";
import MobileVendorTabs from "@/features/vendor-dashboard/components/MobileVendorTabs";
import VendorTopHeader from "@/features/vendor-dashboard/components/VendorTopHeader";
import useIsMobile from "@/hooks/useInMobile";
import VendorFooter from "@/vendor/components/VendorFooter";

export default function VendorLayout() {
  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen flex bg-[var(--color-black-hover)]/20">
      {/* {!isMobile && <VendorSidebar />} */}

      <div className="flex-1 flex flex-col">
        {!isMobile && <VendorTopHeader />}

        <main className="flex-1 mt-4">
          <Outlet />
        </main>
        <footer>{!isMobile && <VendorFooter />}</footer>
        {isMobile && <div className="mt-24"></div>}
        {isMobile && <MobileVendorTabs />}
      </div>
    </div>
  );
}
