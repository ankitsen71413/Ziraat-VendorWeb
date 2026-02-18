import {
  ageValidator,
  emailValidator,
  nameValidator,
} from "@/utils/validators";
import { z } from "zod";

export const profileUpdateSchema = z.object({
  fullName: nameValidator,

  phone: z
    .string()
    .regex(/^[0-9]{10}$/, "Enter a valid 10-digit mobile number"),

  email: emailValidator,

  age: ageValidator,

  gender: z.string().min(1, "Required Field"),

  profilePic: z.any().optional(),
});
