import axiosInstance from "@/api/client/axiosInstance";

export const sendOtpApi = async (data) => {
  const response = await axiosInstance.post("/ForgotPassword", data);
  return response.data;
};

export const verifyOtpApi = async (data) => {
  console.log(data, "data in api verify service");

  const response = await axiosInstance.post("/VerifyOtpAndResetPassword", data);
  return response.data;
};

export const resetPasswordApi = async (data) => {
  const response = await axiosInstance.post("/user/set-password", data);
  return response.data;
};
