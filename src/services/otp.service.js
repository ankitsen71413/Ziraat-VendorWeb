// 🔢 OTP VERIFY

import axiosInstance from "@/api/client/axiosInstance";

// ----------------------------------------------------


export const sendUserOtp = async (phoneNumber) => {
  const response = await axiosInstance.post("/api/core/otpverification/send", {
    phoneNumber,
  });
  return response.data;
};

// ✅ VERIFY OTP
export const verifyUserOtp = async (data) => {
  const response = await axiosInstance.post(
    "/api/core/otpverification/verify",
    data
  );
  return response.data;
};

