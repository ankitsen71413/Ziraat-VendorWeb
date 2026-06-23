import { getVendorReports } from "@/services/analytics/reportsManagementServices";
import { useQuery } from "@tanstack/react-query";

const getVendorId = () => localStorage.getItem("vendor_id");

export const useVendorReports = () => {
  const vendorId = getVendorId();

  return useQuery({
    queryKey: ["vendorReports", vendorId],
    queryFn: () => getVendorReports(vendorId),
    enabled: !!vendorId,
  });
};
