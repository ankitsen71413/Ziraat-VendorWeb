import axiosInstance from "@/api/client/axiosInstance";


export const changePasswordApi = async (data) => {
  const response = await axiosInstance.post(
    "/user/change-password",
    {},
    {
   
      params: {
        OldPassword: data.currentPassword,
        NewPassword: data.newPassword,
        ConfirmPassword: data.confirmPassword,
      },
    }
  );

  return response.data;
};