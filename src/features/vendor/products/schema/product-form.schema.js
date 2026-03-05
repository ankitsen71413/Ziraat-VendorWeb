// product.schema.ts
import { z } from "zod";

export const productSchema = z
  .object({
    id: z.coerce.number().min(1, "Required Field"),
    productId: z.coerce.number().min(1, "Required Field"),

    batchNo: z.string().min(1, "Required Field"),
    manufacturingDate: z.string().min(1, "Required Field"),
    expiryDate: z.string().min(1, "Required Field"),

    mrp: z.coerce.number().min(1, "Required Field"),
    salePrice: z.coerce.number().min(1, "Required Field"),
    taxRate: z.coerce.number().min(1, "Required Field"),
    availableForCredit: z.enum(["yes", "no"]).transform((val) => val === "yes"),

    creditHike: z.coerce.number().optional(),

    assignedPrice: z.coerce.number().min(1, "Required Field"),
    discountPrice: z.coerce.number().min(1, "Required Field"),
    stockQuantity: z.coerce.number().min(1, "Required Field"),

    isActive: z.boolean(),
  })
  .superRefine((data, ctx) => {
    if (data.availableForCredit && (!data.creditHike || data.creditHike <= 0)) {
      ctx.addIssue({
        path: ["creditHike"],
        code: "custom",
        message: "Credit Hike is Required",
      });
    }
  })

  .refine(
    (data) => new Date(data.expiryDate) > new Date(data.manufacturingDate),
    {
      message: "Expiry must be after manufacturing date",
      path: ["expiryDate"],
    },
  )
  .refine((data) => data.salePrice <= data.mrp, {
    message: "Sale price cannot exceed MRP",
    path: ["salePrice"],
  })
  .refine((data) => data.discountPrice <= data.assignedPrice, {
    message: "Discount cannot exceed assigned price",
    path: ["discountPrice"],
  });
