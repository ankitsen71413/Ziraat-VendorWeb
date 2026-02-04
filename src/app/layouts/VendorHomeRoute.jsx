import Spinner from "@/components/ui/Spinner";
import VendorDashboard from "@/features/vendor-dashboard/pages/VendorHomeScreen";
import CompleteProfileModal from "@/features/vendor/components/CompleteProfileModal";
import ProfileGatePage from "@/features/vendor/pages/ProfileGatePage";
import { useVendorProfileCompletion } from "@/hooks/useVendorProfileCompletion";
import { useEffect, useState } from "react";

export default function VendorHomeRoute() {
  const { isLoading, allowed, status } = useVendorProfileCompletion();
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (allowed === false) setShowModal(true);
  }, [allowed]);

  useEffect(() => {
    document.body.style.overflow = showModal ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [showModal]);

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

      {!allowed && showModal && (
        <ProfileGatePage
          completedCount={status.completedCount}
          licenseCompleted={status.licenseCompleted}
          isModal
        />
      )}
    </>
  );
}
