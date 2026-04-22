import Spinner from "@/components/ui/Spinner";
import VendorDashboard from "@/features/vendor/products/pages/VendorHomeScreen";
import ProfileGatePage from "@/features/vendor/dashboard/pages/ProfileGatePage";
import { useVendorProfileCompletion } from "@/hooks/useVendorProfileCompletion";
import { useEffect, useLayoutEffect, useState } from "react";

export default function VendorHomeRoute() {
  const { isLoading, allowed, status } = useVendorProfileCompletion();
  const [showModal, setShowModal] = useState(false);
  console.log(status, "status");

  useEffect(() => {
    if (allowed === false) setShowModal(true);
  }, [allowed]);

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
