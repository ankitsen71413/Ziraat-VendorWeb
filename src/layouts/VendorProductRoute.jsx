import Spinner from "@/components/ui/Spinner";
import ProfileGatePage from "@/features/vendor/dashboard/pages/ProfileGatePage";
import AddedProducts from "@/features/vendor/products/pages/AddedProducts";
import { useVendorProfileCompletion } from "@/hooks/useVendorProfileCompletion";

export default function VendorProductRoute() {
  const { isLoading, allowed, status } = useVendorProfileCompletion();

  if (isLoading || !status) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    );
  }

  return allowed ? (
    <AddedProducts />
  ) : (
    <ProfileGatePage
      completedCount={status.completedCount}
      licenseCompleted={status.licenseCompleted}
    />
  );
}
