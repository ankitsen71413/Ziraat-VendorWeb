import {
  ageValidator,
  emailValidator,
  nameValidator,
  phoneValidator,
} from "@/utils/validators";
import { z } from "zod";

export const profileSchema = z
  .object({
    fullName: nameValidator,

    phone: phoneValidator,
    email: emailValidator,

    age: ageValidator,

    gender: z.string().min(1, "Required Field"),

    password: z
      .string()
      .min(1, "Required Field")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{7,}$/,
        "Password must be at least 7 characters long and include an uppercase letter, a lowercase letter, a number, and a special character.",
      ),

    confirmPassword: z.string().min(1, "Required Field"),

    profilePic: z.any().optional(),
    
    consent: z.boolean().refine((val) => val === true, {
      message: "Please agree to the User Consent Policy",
    }),
  })
  

  // Password match logic
  .superRefine(({ password, confirmPassword }, ctx) => {
    if (password !== confirmPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Passwords do not match",
      });
    }
  });
