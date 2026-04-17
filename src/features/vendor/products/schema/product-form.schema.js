import { z } from "zod";

// Coerces "true"/"false" strings from <select> → real boolean
const coercedBoolean = z
  .union([z.boolean(), z.enum(["true", "false"])])
  .transform((val) => val === true || val === "true");

export const productSchema = z
  .object({
    productId: z.union([z.string(), z.number()]).optional(),
    batchNumber: z.string().min(1, "Required Field"),
    manufacturingDate: z.string().min(1, "Required Field"),

    maximumRetailPrice: z.coerce.number().min(1, "Required Field"),
    assignedPrice: z.coerce.number().min(1, "Required Field"),

    taxRate: z.coerce
      .number({ invalid_type_error: "Required Field" })
      .min(0, "Required Field"),

    isAvailableForCreditBuyers: coercedBoolean,

    creditSaleHikePercentage: z.coerce.number().min(0).optional(),

    stockQuantity: z.coerce.number().min(1, "Required Field"),

    isActive: coercedBoolean.default(true),
  })
  .superRefine((data, ctx) => {
    if (
      data.isAvailableForCreditBuyers === true &&
      (!data.creditSaleHikePercentage || data.creditSaleHikePercentage <= 0)
    ) {
      ctx.addIssue({
        path: ["creditSaleHikePercentage"],
        code: "custom",
        message: "Credit Hike % is required and must be greater than 0",
      });
    }
  })
  // .refine(
  //   (data) => new Date(data.expiryDate) > new Date(data.manufacturingDate),
  //   {
  //     message: "Expiry must be after manufacturing date",
  //     path: ["expiryDate"],
  //   },
  // )
  .refine((data) => data.assignedPrice <= data.maximumRetailPrice, {
    message: "Sale price cannot exceed MRP",
    path: ["assignedPrice"],
  });
// .refine((data) => data.discountPrice <= data.assignedPrice, {
//   message: "Discount price cannot exceed sale price",
//   path: ["discountPrice"],
// });
