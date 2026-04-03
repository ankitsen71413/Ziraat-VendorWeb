import {
  otpValidator,
  passwordValidator,
  phoneValidator,
} from "@/utils/validators";
import { z } from "zod";

export const forgotPasswordSchema = z.object({
  phoneNumber: phoneValidator,
});

export const verifyOtpSchema = z
  .object({
    otp: otpValidator,
    newPassword: passwordValidator,
    confirmPassword: z.string().min(1, "Required Field"),
  })
  .superRefine(({ newPassword, confirmPassword }, ctx) => {
    if (newPassword !== confirmPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Passwords do not match",
      });
    }
  });
