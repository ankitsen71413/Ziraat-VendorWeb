import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/api/client/axiosInstance";
import Spinner from "@/components/ui/Spinner";
import VendorDashboard from "@/features/vendor/products/pages/VendorHomeScreen";
import ProfileGatePage from "@/features/vendor/dashboard/pages/ProfileGatePage";
import { useVendorProfileCompletion } from "@/hooks/useVendorProfileCompletion";
import { useAuth } from "@/providers/AuthContext";
import { useEffect, useState } from "react";

export default function VendorHomeRoute() {
  const { userId } = useAuth();
  const { isLoading, allowed, status } = useVendorProfileCompletion();
  const [showModal, setShowModal] = useState(false);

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

  const normalizedStatus = String(verificationData?.status || "").toLowerCase();
  const isDisabledVendor =
    normalizedStatus === "disabled" ||
    (normalizedStatus === "active" && verificationData?.isActive === false);

  useEffect(() => {
    if (allowed === false && !isDisabledVendor) {
      setShowModal(true);
    } else {
      setShowModal(false);
    }
  }, [allowed, isDisabledVendor]);

  if (isLoading || !status) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    );
  }

  return (
    <>
      <VendorDashboard />

      {!allowed && !isDisabledVendor && showModal && (
        <ProfileGatePage
          completedCount={status.completedCount}
          licenseCompleted={status.licenseCompleted}
          isModal
        />
      )}
    </>
  );
}
