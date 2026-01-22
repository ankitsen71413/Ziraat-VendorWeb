import { Outlet } from "react-router-dom";
import MobileVendorTabs from "@/features/vendor-dashboard/components/MobileVendorTabs";
import useIsMobile from "@/hooks/useInMobile";

export default function VendorLayout() {
  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 pb-20">
        <Outlet />
      </main>

      {isMobile && <MobileVendorTabs />}
    </div>
  );
}
