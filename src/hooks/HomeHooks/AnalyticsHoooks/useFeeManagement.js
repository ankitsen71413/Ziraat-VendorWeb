// ✅ Vendor Dashboard Hooks
import { getVendorFees } from "@/services/analytics/feeManagementServices";
import { useQuery } from "@tanstack/react-query";

const getVendorId = () => localStorage.getItem("vendor_id");

export const useVendorFees = () => {
  const vendorId = getVendorId();

  return useQuery({
    queryKey: ["vendorFees", vendorId],
    queryFn: () => getVendorFees(vendorId),
    enabled: !!vendorId,
  });
};
