import { z } from "zod";

export const bankAccountSchema = z
  .object({
    accountHolderName: z.string().min(1, "Account Holder Name is required"),

    accountNumber: z
      .string()
      .regex(/^[0-9]{9,18}$/, "Enter a valid Account Number"),

    confirmAccountNumber: z
      .string()
      .regex(/^[0-9]{9,18}$/, "Enter a valid Account Number"),

    ifscCode: z
      .string()
      .regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Enter a valid IFSC Code"),

    bankName: z.string().min(1, "Bank Name is required"),

    branchName: z.string().min(1, "Branch Name is required"),

    isActive: z.boolean().optional(),
  })
  .refine(
    (data) => data.accountNumber === data.confirmAccountNumber,
    {
      message: "Account Number and Confirm Account Number must match",
      path: ["confirmAccountNumber"], 
    }
  );

export default bankAccountSchema;
