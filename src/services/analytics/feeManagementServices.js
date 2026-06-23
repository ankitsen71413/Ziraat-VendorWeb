import axiosInstance from "@/api/client/axiosInstance";

export const getVendorFees = async (vendorId) => {
  const response = await axiosInstance.get(
    `/api/vendor-dashboard/${vendorId}/fees`,
  );
  return response.data;
};
