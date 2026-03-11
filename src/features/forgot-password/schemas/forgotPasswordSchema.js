import {
  otpValidator,
  passwordValidator,
  phoneValidator,
} from "@/utils/validators";
import { z } from "zod";

export const forgotPasswordSchema = z.object({
  phone: phoneValidator,
});

export const verifyOtpSchema = z.object({
  otp: otpValidator,
});

export const resetPasswordSchema = z
  .object({
    password: passwordValidator,

    confirmPassword: passwordValidator,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
