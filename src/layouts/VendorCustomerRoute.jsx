import Spinner from "@/components/ui/Spinner";
import Customers from "@/features/vendor/customers/Customers";
import ProfileGatePage from "@/features/vendor/dashboard/pages/ProfileGatePage";
import { useVendorProfileCompletion } from "@/hooks/useVendorProfileCompletion";
import { useEffect, useState } from "react";

export default function VendorCustomerRoute() {
  const { isLoading, allowed, status } = useVendorProfileCompletion();
  const [showModal, setShowModal] = useState(false);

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
      <Customers />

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
