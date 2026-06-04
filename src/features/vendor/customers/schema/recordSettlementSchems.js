import { z } from "zod";

export const recordSettlementSchema = z.object({
  amount: z
    .string()
    .min(1, "Amount is required")
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
      message: "Amount must be a valid positive number",
    }),

  method: z.string().min(1, "Payment method is required"),

  transactionId: z.string().optional(),

  date: z.string().min(1, "Date is required"),

  reminderDate: z.string().min(1, "Reminder date is required"),

  note: z.string().optional(),
});