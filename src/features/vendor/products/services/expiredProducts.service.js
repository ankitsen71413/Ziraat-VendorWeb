import axiosInstance from "@/api/client/axiosInstance";

export const getExpiredVendorProducts = async (vendorId) => {
  const { data } = await axiosInstance.get(
    `/api/vendors/${vendorId}/products/expired`,
  );

  return data;
};
