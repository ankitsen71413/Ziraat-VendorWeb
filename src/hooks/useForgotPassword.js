import { sendOtpApi } from "@/services/forgotPasswordService";
import { useMutation } from "@tanstack/react-query";



export const useSendOtpMutation = () => {
  return useMutation({
    mutationFn: sendOtpApi,
  });
};
