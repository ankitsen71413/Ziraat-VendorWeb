// hooks/useVendorAccessStatus.ts
import { useAuth } from "@/providers/AuthContext";
import { getVendorProductAccessStatus } from "@/utils/vendorProfileStatus";
import {
  useVendorFinancialQuery,
  useVendorLicenseQuery,
  useVendorOperationsQuery,
  useVendorProductsQuery,
  useVendorProfileQuery,
  useVendorSupportQuery,
} from "@/features/supplier-registration/hooks/vendorQueryHooks";

export function useVendorProfileCompletion() {
  const { userId } = useAuth();

  const profile = useVendorProfileQuery(userId);
  const licenseQuery = useVendorLicenseQuery(userId);
  const products = useVendorProductsQuery(userId);
  const operations = useVendorOperationsQuery(userId);
  const financial = useVendorFinancialQuery(userId);
  const support = useVendorSupportQuery(userId);
  console.log(licenseQuery, "licensedata");
  console.log(support.data, "supportdata");
  console.log(financial, "financialdata");

  const isLoading =
    profile.isLoading ||
    licenseQuery.isLoading ||
    products.isLoading ||
    operations.isLoading ||
    financial.isLoading ||
    support.isLoading;

  if (isLoading) {
    return {
      isLoading: true,
      allowed: false,
      status: null,
    };
  }

  const status = getVendorProductAccessStatus({
    profileData: profile.data,
    licenseData: licenseQuery.data,
    productsData: products.data,
    operationsData: operations.data,
    financialData: financial.data,
    supportData: support.data,
  });

  return {
    isLoading: false,
    allowed: status.allowed,
    // allowed: true, // For testing purposes, allow access regardless of status

    status,
  };
}
