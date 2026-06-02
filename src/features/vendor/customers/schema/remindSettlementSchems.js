import { z } from "zod";

export const remindSettlementSchema = z.object({
    pendingAmount: z
        .string()
        .min(1, "Pending amount is required")
        .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
            message: "Pending amount must be a valid positive number",
        }),

    title: z
        .string()
        .min(1, "Notification title is required")
        .max(100, "Title must be at most 100 characters"),

    message: z
        .string()
        .min(1, "Message is required")
        .max(500, "Message must be at most 500 characters"),
});