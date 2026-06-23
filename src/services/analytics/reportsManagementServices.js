import axiosInstance from "@/api/client/axiosInstance";
export const getVendorReports = async (vendorId) => {
  const response = await axiosInstance.get(
    `/api/vendor-dashboard/${vendorId}/reports`,
  );
  return response.data;
};
