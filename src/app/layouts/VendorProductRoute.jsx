// components/shared/VendorProductRoute.tsx
import { Outlet } from "react-router-dom";
import Spinner from "@/components/ui/Spinner";
import { getVendorProductAccessStatus } from "@/utils/vendorProfileStatus";
import { useAuth } from "@/providers/AuthContext";
import {
  useVendorFinancialQuery,
  useVendorLicenseQuery,
  useVendorOperationsQuery,
  useVendorProductsQuery,
  useVendorProfileQuery,
  useVendorSupportQuery,
} from "@/features/supplier-registration/hooks/vendorQueryHooks";
import ProfileGatePage from "@/features/vendor/pages/ProfileGatePage";
import AddedProducts from "@/features/vendor-dashboard/pages/AddedProducts";

export default function VendorProductRoute() {
  const { userId } = useAuth();

  const profile = useVendorProfileQuery(userId);
  const license = useVendorLicenseQuery(userId);
  const products = useVendorProductsQuery(userId);
  const operations = useVendorOperationsQuery(userId);
  const financial = useVendorFinancialQuery(userId);
  const support = useVendorSupportQuery(userId);

  const isLoading =
    profile.isLoading ||
    license.isLoading ||
    products.isLoading ||
    operations.isLoading ||
    financial.isLoading ||
    support.isLoading;

  if (isLoading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    );
  }

  const status = getVendorProductAccessStatus({
    profileData: profile.data,
    licenseData: license.data,
    productsData: products.data,
    operationsData: operations.data,
    financialData: financial.data,
    supportData: support.data,
  });

  if (!status.allowed) {
    return (
      <ProfileGatePage
        completedCount={status.completedCount}
        licenseCompleted={Boolean(license.data)}
      />
    );
  } else {
    return <AddedProducts />;
  }

  //   return <Outlet />;
}
