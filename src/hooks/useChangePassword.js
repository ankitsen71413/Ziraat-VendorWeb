import { changePasswordApi } from "@/services/changePasswordService";
import { useMutation } from "@tanstack/react-query";


export const useChangePassword = () => {
  return useMutation({
    mutationFn: changePasswordApi,
  });
};