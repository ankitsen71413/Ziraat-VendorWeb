import { getHomeData } from "@/services/homeServices/homeServices";
import { useQuery } from "@tanstack/react-query";

export const useVendorDashboard = () => {
  const vendorId = localStorage.getItem("vendor_id");

  return useQuery({
    queryKey: ["vendorDashboard", vendorId],
    queryFn: () => getHomeData(vendorId),
    enabled: !!vendorId,
  });
};
