import { z } from "zod";

export const profileUpdateSchema = z.object({
  fullName: z.string().min(1, "Required Field"),

  phone: z
    .string()
    .regex(/^[0-9]{10}$/, "Enter a valid 10-digit mobile number"),

  email: z
    .string()
    .email("Enter a valid email")
    .optional()
    .or(z.literal("")),

  age: z.coerce
    .number()
    .min(1, "Age must be at least 1")
    .max(120, "Enter a valid age"),

  gender: z.string().min(1, "Required Field"),

  profilePic: z.any().optional(),
});
