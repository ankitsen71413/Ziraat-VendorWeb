import axiosInstance from "@/api/client/axiosInstance";

export const logoutAllApi = async () => {
  const response = await axiosInstance.post("/api/core/account/logout");
  return response.data;
};
