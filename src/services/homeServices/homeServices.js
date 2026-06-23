import axiosInstance from "@/api/client/axiosInstance";

export const getHomeData = async (vendorId) => {
  const response = await axiosInstance.get(
    `api/vendor-dashboard/${vendorId}/home`,
  );
  return response.data;
};
