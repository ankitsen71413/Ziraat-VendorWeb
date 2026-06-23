import { getCreditManagementData } from "@/services/analytics/creditManagementServices";
import { useQuery } from "@tanstack/react-query";

export const useCreditManagement = () => {
  const vendorId = localStorage.getItem("vendor_id");

  return useQuery({
    queryKey: ["creditManagement", vendorId],
    queryFn: () => getCreditManagementData(vendorId),
    enabled: !!vendorId,
  });
};
