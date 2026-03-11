import { z } from "zod";

/**
 * Forgot Password
 */
export const forgotPasswordSchema = z.object({
  phone: z
    .string()
    .trim()
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number is too long")
    .regex(/^[0-9]+$/, "Phone number must contain only digits"),
});

/**
 * Verify OTP
 */
export const verifyOtpSchema = z.object({
  otp: z
    .string()
    .min(6, "Enter 6 digit OTP")
    .max(6, "Enter 6 digit OTP"),
});

/**
 * Reset Password
 */

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(6, "Password must be at least 6 characters"),

    confirmPassword: z
      .string()
      .min(6, "Confirm password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });