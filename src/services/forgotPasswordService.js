// import axiosInstance from "../api/client/axiosInstance";
 
// /* SEND OTP */
// export const sendOtpService = async (phoneNumber: string) => {
//   const { data } = await axiosInstance.post("/api/core/send-otp", {
//     phoneNumber,
//   });
 
//   return data;
// };
 
// /* VERIFY OTP */
// export const verifyOtpService = async ({
//   phoneNumber,
//   otp,
// }: {
//   phoneNumber: string;
//   otp: string;
// }) => {
//   const { data } = await axiosInstance.post("/api/core/otpverfication", {
//     phoneNumber,
//     otp,
//   });
 
//   return data;
// };
 
// /* RESET PASSWORD */
// export const resetPasswordService = async ({
//   phoneNumber,
//   password,
// }: {
//   phoneNumber: string;
//   password: string;
// }) => {
//   const { data } = await axiosInstance.post("/user/set-password", {
//     phoneNumber,
//     password,
//   });
 
//   return data;
// };



import axiosInstance from "@/api/client/axiosInstance";


export const sendOtpApi = async (data) => {
  const response = await axiosInstance.post("/api/core/send-otp", data);
  return response.data;
};