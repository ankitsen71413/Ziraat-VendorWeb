import { useQuery } from "@tanstack/react-query";
import { getItemFromLocalStorage } from "@/utils/localStorage";
import { getExpiredVendorProducts } from "../services/expiredProducts.service";

export const useExpiredProducts = () => {
  const vendorId = getItemFromLocalStorage("vendor_id");

  return useQuery({
    queryKey: ["expiredVendorProducts", vendorId],
    queryFn: () => getExpiredVendorProducts(vendorId),
    enabled: Boolean(vendorId),
  });
};
