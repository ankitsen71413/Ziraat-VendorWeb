import { useMutation } from "@tanstack/react-query";
import axios from "axios";

export const useForgotPassword = () =>
  useMutation({
    mutationFn: (data: { email: string }) =>
      axios.post("/auth/forgot-password", data),
  });

export const useVerifyOtp = () =>
  useMutation({
    mutationFn: (data: { email: string; otp: string }) =>
      axios.post("/auth/verify-otp", data),
  });

export const useResetPassword = () =>
  useMutation({
    mutationFn: (data: { email: string; password: string }) =>
      axios.post("/auth/reset-password", data),
  });