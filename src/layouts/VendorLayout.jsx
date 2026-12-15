import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { Bell } from "lucide-react";
import MobileVendorTabs from "@/features/vendor/dashboard/components/MobileVendorTabs";
import VendorTopHeader from "@/features/vendor/dashboard/components/VendorTopHeader";
import useIsMobile from "@/hooks/useInMobile";
import VendorFooter from "@/vendor/components/VendorFooter";
import { useAuth } from "@/providers/AuthContext";
import { useProfileQuery } from "@/features/supplier-registration/hooks/vendorQueryHooks";
import { useVendorNotifications } from "@/providers/NotificationProvider";
import OnboardingPaymentModal from "@/components/shared/OnboardingPaymentModal";

function MobileTopBar() {
  const navigate = useNavigate();
  const { userId } = useAuth();
  const { data: userProfileData } = useProfileQuery(userId);
  const { unreadCount } = useVendorNotifications();

  const userName = userProfileData?.fullName || "Vendor";
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-50 bg-[var(--color-white)] border-b">
      <div className="flex items-center justify-between h-14 px-4">
        <NavLink to="/" className="flex items-center gap-2">
          <img
            src="/assets/images/ziraat.jpeg"
            alt="ziraat"
            width={60}
            height={60}
          />
        </NavLink>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate("/order-notification")}
            aria-label="Notifications"
            className="relative p-2 rounded-full hover:bg-[var(--color-black-hover)] transition"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[var(--color-error)] px-1 text-[10px] font-bold text-white">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate("/supplier-profile")}
            aria-label="Open vendor profile"
            className="flex items-center justify-center w-9 h-9 rounded-full text-xs font-semibold cursor-pointer"
            style={{
              backgroundColor: "var(--color-secondary)",
              color: "var(--color-white)",
            }}
          >
            {userInitial}
          </button>
        </div>
      </div>
    </header>
  );
}

export default function VendorLayout() {
  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen flex bg-[var(--color-black-hover)]/20">
      <div className="flex-1 flex flex-col">
        {!isMobile && <VendorTopHeader />}
        {isMobile && <MobileTopBar />}

        <main className="flex-1 mt-4">
          <Outlet />
        </main>
        <OnboardingPaymentModal />
        <footer>{!isMobile && <VendorFooter />}</footer>
        {isMobile && <div className="mt-24"></div>}
        {isMobile && <MobileVendorTabs />}
      </div>
    </div>
  );
}
