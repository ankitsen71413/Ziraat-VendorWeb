import Spinner from "@/components/ui/Spinner";
import VendorDashboard from "@/features/vendor-dashboard/pages/VendorHomeScreen";
import VendorProfileScreen from "@/features/supplier-registration/vendorProfileCompletion/VendorProfileScreen";
import { useVendorProfileCompletion } from "@/hooks/useVendorProfileCompletion";

export default function VendorHomeRoute() {
  const { isLoading, allowed } = useVendorProfileCompletion();

  if (isLoading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    );
  }

  return allowed ? <VendorDashboard /> : <VendorProfileScreen />;
}
