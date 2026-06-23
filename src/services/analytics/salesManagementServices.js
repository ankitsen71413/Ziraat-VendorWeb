// ✅ Fixed service
import axiosInstance from "@/api/client/axiosInstance";

export const getsalesManagementAnalytics = async (vendorId) => {
  const response = await axiosInstance.get(
    `/api/vendor-dashboard/${vendorId}/sales`, // ✅ backtick template literal
  );
  return response.data;
};
