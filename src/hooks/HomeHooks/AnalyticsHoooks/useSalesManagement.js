// useSalesManagement.js
import { useQuery } from "@tanstack/react-query";
import { getsalesManagementAnalytics } from "@/services/analytics/salesManagementServices";

export const usesalesManagement = () => {
  // ← must match exactly what you import
  const vendorId = localStorage.getItem("vendor_id");

  return useQuery({
    queryKey: ["salesManagementAnalytics", vendorId],
    queryFn: () => getsalesManagementAnalytics(vendorId),
    enabled: !!vendorId,
  });
};
