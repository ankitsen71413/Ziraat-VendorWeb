import { useEffect, useState } from "react";
import { Outlet, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, Bell, X } from "lucide-react";
import axiosInstance from "@/api/client/axiosInstance";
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
  const { userId } = useAuth();
  const location = useLocation();
  const [bannerDismissed, setBannerDismissed] = useState(false);

  const { data: verificationData } = useQuery({
    queryKey: ["vendor-verification-status", userId],
    queryFn: async () => {
      const res = await axiosInstance.get("/api/vendors/verification-status");
      return res.data;
    },
    enabled: Boolean(userId),
    refetchOnWindowFocus: true,
    staleTime: 15000,
  });

  const vendorStatus = String(verificationData?.status || "").toLowerCase();
  const isDisabled =
    vendorStatus === "disabled" ||
    (vendorStatus === "active" && verificationData?.isActive === false);

  useEffect(() => {
    setBannerDismissed(false);
  }, [location.pathname, location.search]);

  return (
    <div className="min-h-screen flex bg-[var(--color-black-hover)]/20">
      <div className="flex-1 flex flex-col">
        {!isMobile && <VendorTopHeader />}
        {isMobile && <MobileTopBar />}

        {isDisabled && !bannerDismissed && (
          <div
            role="alert"
            className="w-full bg-red-600 text-white border-b border-red-700 px-4 py-2.5 shadow-sm"
          >
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="h-4 w-4 shrink-0 text-white" />
                <span>
                  <strong>Account Disabled:</strong> Your vendor profile is currently disabled. You can still update your profile and manage products here, but your products are not visible to growers.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setBannerDismissed(true)}
                aria-label="Close disabled notification"
                className="p-1 rounded-md hover:bg-red-700/80 transition cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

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
