// ✅ Fixed hook
import { useQuery } from "@tanstack/react-query";
import { getProductManagementAnalytics } from "@/services/analytics/productManagementServices";

export const useProductManagementAnalytics = () => {
  const vendorId = localStorage.getItem("vendor_id");

  return useQuery({
    queryKey: ["productManagementAnalytics", vendorId],
    queryFn: () => getProductManagementAnalytics(vendorId),
    enabled: !!vendorId,
  });
};
