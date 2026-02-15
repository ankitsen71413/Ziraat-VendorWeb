import { z } from "zod";

export const bankAccountSchema = z
  .object({
    accountHolderName: z.string().min(1, "Required Field"),

    accountNumber: z
      .string()
      .min(1, "Required Field")
      .regex(/^[0-9]{9,18}$/, "Enter a valid Account Number"),

    confirmAccountNumber: z
      .string()
      .min(1, "Required Field")
      .regex(/^[0-9]{9,18}$/, "Enter a valid Account Number"),

    ifscCode: z
      .string()
      .min(1, "Required Field")
      .regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Enter a valid IFSC Code"),

    bankName: z.string().min(1, "Required Field"),

    branchName: z.string().min(1, "Required Field"),

    isActive: z.boolean().optional(),
  })
  .refine((data) => data.accountNumber === data.confirmAccountNumber, {
    message: "Account numbers must match",

    path: ["confirmAccountNumber"],
  });

export default bankAccountSchema;
