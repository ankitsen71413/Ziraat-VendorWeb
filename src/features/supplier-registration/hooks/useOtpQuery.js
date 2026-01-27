import { sendUserOtp, verifyUserOtp,  } from "@/services/otp.service";
import { useMutation } from "@tanstack/react-query";

export const useSendOtpMutation = () =>
  useMutation({ mutationFn: sendUserOtp });

export const useOtpVerifyMutation = () =>
  useMutation({ mutationFn: verifyUserOtp });