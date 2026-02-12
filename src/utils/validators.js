import { z } from "zod";

export const emailValidator = z
  .string({ required_error: "Email is required" })
  .nonempty("Email is required")
  .refine((val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
    message: "Invalid email",
  });

export const passwordValidator = z
  .string()
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{7,}$/,
    "Password must be at least 7 characters long and include an uppercase letter, a lowercase letter, a number, and a special character.",
  );

export const phoneValidator = z
  .string()
  .min(1, "Required Field")
  .regex(/^[0-9]{10}$/, "Enter a valid 10-digit mobile number");

export const nameValidator = z.string().min(2, "Name is required");

export const ageValidator = z
  .string()
  .min(1, "Required Field")
  .regex(/^[0-9]+$/, "Required Field")
  .refine((val) => val >= 18, "Age must be at least 18")
  .refine((val) => val <= 120, "Enter a valid age");

export const fullNameValidator = z.string().min(2, "Full name is required");
export const otpValidator = z
  .string()
  .regex(/^[0-9]{6}$/, "Enter a valid 6-digit OTP");

export const loginPasswordValidator = z.string().min(1, "Required Field");
