import { useMutation } from "@tanstack/react-query";

import {
  sendOtpApi,
  verifyOtpApi,
  resetPasswordApi,
} from "../services/forgot-password.service";

/* SEND OTP */
export const useSendOtpMutation = () => {
  return useMutation({
    mutationFn: sendOtpApi,
  });
};

/* VERIFY OTP */
export const useVerifyOtpMutation = () => {
  return useMutation({
    mutationFn: verifyOtpApi,
  });
};

/* RESET PASSWORD */
export const useResetPasswordMutation = () => {
  return useMutation({
    mutationFn: resetPasswordApi,
  });
};
