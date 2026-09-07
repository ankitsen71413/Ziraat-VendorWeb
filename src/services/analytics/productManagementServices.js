// ✅ Fixed service
import axiosInstance from "@/api/client/axiosInstance";

export const getProductManagementAnalytics = async (vendorId) => {
  const response = await axiosInstance.get(
    `/api/vendor-dashboard/${vendorId}/inventory`, // ✅ backtick template literal
  );
  return response.data;
};
