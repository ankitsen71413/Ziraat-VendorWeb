import { z } from "zod";

export const VendorOffersSchema = z
  .object({
    name: z
      .string({ required_error: "Name is required" })
      .trim()
      .min(1, "Name is required"),

    description: z.string().trim().optional(),

    couponCode: z
      .string({ required_error: "Coupon code is required" })
      .trim()
      .min(1, "Coupon code is required"),

    usageLimitPerCoupon: z.coerce
      .number({
        required_error: "Usage limit per coupon is required",
        invalid_type_error: "Usage limit per coupon must be a number",
      })
      .int("Must be a whole number")
      .min(1, "Usage limit per coupon must be at least 1"),

    usageLimitPerCustomer: z.coerce
      .number({
        required_error: "Usage limit per customer is required",
        invalid_type_error: "Usage limit per customer must be a number",
      })
      .int("Must be a whole number")
      .min(1, "Usage limit per customer must be at least 1"),

    startDate: z
      .string({ required_error: "Start date is required" })
      .min(1, "Start date is required"),

    endDate: z
      .string({ required_error: "End date is required" })
      .min(1, "End date is required"),

    apply: z
      .string({ required_error: "Please select an apply type" })
      .min(1, "Please select an apply type"),

    discountAmount: z.coerce
      .number({
        required_error: "Discount amount is required",
        invalid_type_error: "Discount amount must be a number",
      })
      .min(0.01, "Discount amount must be greater than 0"),

    maxDiscountAmount: z.coerce
      .number({
        required_error: "Max discount amount is required",
        invalid_type_error: "Max discount amount must be a number",
      })
      .min(0.01, "Max discount amount must be greater than 0"),

    isActive: z.boolean().default(false),

    productIds: z.array(z.coerce.number()).optional().default([]),
  })
  .refine(
    (data) =>
      !data.startDate ||
      !data.endDate ||
      new Date(data.endDate) >= new Date(data.startDate),
    { message: "End date must be after start date", path: ["endDate"] },
  );
