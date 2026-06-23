import axiosInstance from "@/api/client/axiosInstance";

export const getCreditManagementData = async (vendorId) => {
  const response = await axiosInstance.get(
    `/api/vendor-dashboard/${vendorId}/credit`,
  );
  return response.data;
};
