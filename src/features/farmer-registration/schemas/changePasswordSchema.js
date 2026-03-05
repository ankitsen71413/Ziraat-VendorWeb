import { passwordValidator } from "@/utils/validators";
import { z } from "zod";

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Required Field"),

    newPassword: passwordValidator,

    confirmPassword: z.string().min(1, "Required Field"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
