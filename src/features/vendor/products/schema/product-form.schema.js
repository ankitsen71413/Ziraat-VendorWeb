import { z } from "zod";

// Coerces "true"/"false" strings from <select> → real boolean
const coercedBoolean = z
  .union([z.boolean(), z.enum(["true", "false"])])
  .transform((val) => val === true || val === "true");

const isEmptyValue = (v) => v === undefined || v === null || v === "";

const getTodayDateString = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const validateBatchAndDates = (data, ctx) => {
  if (!data.batchNumber || !String(data.batchNumber).trim()) {
    ctx.addIssue({
      path: ["batchNumber"],
      code: "custom",
      message: "Required Field",
    });
  }

  if (!data.manufacturingDate) {
    ctx.addIssue({
      path: ["manufacturingDate"],
      code: "custom",
      message: "Required Field",
    });
  }

  if (!data.expiryDate) {
    ctx.addIssue({
      path: ["expiryDate"],
      code: "custom",
      message: "Required Field",
    });
  } else {
    const todayStr = getTodayDateString();
    if (data.expiryDate < todayStr) {
      ctx.addIssue({
        path: ["expiryDate"],
        code: "custom",
        message: "Expiry date cannot be before today",
      });
    } else if (
      data.manufacturingDate &&
      data.expiryDate < data.manufacturingDate
    ) {
      ctx.addIssue({
        path: ["expiryDate"],
        code: "custom",
        message: "Expiry date must be on or after manufacturing date",
      });
    }
  }
};

const variationSchema = z
  .object({
    id: z.union([z.string(), z.number()]).optional(),
    value: z.string().min(1, "Required Field"),
    name: z.string().optional(),
    normalizedName: z.string().optional(),
    sku: z.string().optional(),
    gtin: z.string().optional(),
    optionCombinations: z.array(z.any()).optional(),
    batchNumber: z.string().optional(),
    manufacturingDate: z.string().optional(),
    expiryDate: z.string().optional(),
    maximumRetailPrice: z.union([z.string(), z.number()]).optional(),
    assignedPrice: z.union([z.string(), z.number()]).optional(),
    taxRate: z.union([z.string(), z.number()]).optional(),
    stockQuantity: z.union([z.string(), z.number()]).optional(),
    isAvailableForCreditBuyers: z
      .union([z.boolean(), z.enum(["true", "false"])])
      .optional(),
    creditSaleHikePercentage: z.union([z.string(), z.number()]).optional(),
    sortIndex: z.coerce.number().optional(),
  })
  .superRefine((data, ctx) => {
    const touched = [
      data.batchNumber,
      data.manufacturingDate,
      data.expiryDate,
      data.maximumRetailPrice,
      data.assignedPrice,
      data.stockQuantity,
    ].some((v) => v !== undefined && v !== null && v !== "");

    if (!touched) return; // vendor never opened/filled this size — fine, skip it

    validateBatchAndDates(data, ctx);

    const mrp = Number(data.maximumRetailPrice);
    if (!mrp || mrp < 1) {
      ctx.addIssue({
        path: ["maximumRetailPrice"],
        code: "custom",
        message: "Required Field",
      });
    }

    const sale = Number(data.assignedPrice);
    if (!sale || sale < 1) {
      ctx.addIssue({
        path: ["assignedPrice"],
        code: "custom",
        message: "Required Field",
      });
    }

    if (
      data.taxRate === undefined ||
      data.taxRate === "" ||
      Number.isNaN(Number(data.taxRate))
    ) {
      ctx.addIssue({
        path: ["taxRate"],
        code: "custom",
        message: "Required Field",
      });
    }

    const stock = Number(data.stockQuantity);
    if (!Number.isInteger(stock) || stock < 1) {
      ctx.addIssue({
        path: ["stockQuantity"],
        code: "custom",
        message: "Must be a whole number of 1 or more",
      });
    }

    if (mrp && sale && sale > mrp) {
      ctx.addIssue({
        path: ["assignedPrice"],
        code: "custom",
        message: "Sale price cannot exceed MRP",
      });
    }

    const creditAvail =
      data.isAvailableForCreditBuyers === true ||
      data.isAvailableForCreditBuyers === "true";

    const hike = data.creditSaleHikePercentage;

    // 0 is allowed; only empty, non-numeric or negative values are rejected
    if (creditAvail && (isEmptyValue(hike) || Number.isNaN(Number(hike)))) {
      ctx.addIssue({
        path: ["creditSaleHikePercentage"],
        code: "custom",
        message: "Credit Hike % is required",
      });
    } else if (!isEmptyValue(hike) && Number(hike) < 0) {
      ctx.addIssue({
        path: ["creditSaleHikePercentage"],
        code: "custom",
        message: "Credit Hike % cannot be negative",
      });
    }
  });

export const productSchema = z
  .object({
    productId: z.union([z.string(), z.number()]).optional(),

    // Only used for plain (non-variant) products — optional here,
    // required conditionally below.
    batchNumber: z.string().optional(),
    manufacturingDate: z.string().optional(),
    expiryDate: z.string().optional(),
    maximumRetailPrice: z.union([z.string(), z.number()]).optional(),
    assignedPrice: z.union([z.string(), z.number()]).optional(),
    taxRate: z.union([z.string(), z.number()]).optional(),
    stockQuantity: z.union([z.string(), z.number()]).optional(),

    isAvailableForCreditBuyers: coercedBoolean.optional(),

    // Empty input stays "empty" (instead of silently becoming 0),
    // so a real 0 is accepted but a blank or negative value is not.
    creditSaleHikePercentage: z.preprocess(
      (v) => (v === "" || v === null ? undefined : v),
      z.coerce.number().min(0, "Credit Hike % cannot be negative").optional(),
    ),

    isActive: coercedBoolean.default(true),

    variations: z.array(variationSchema).optional(),
  })
  .superRefine((data, ctx) => {
    const hasVariations =
      Array.isArray(data.variations) && data.variations.length > 0;

    if (!hasVariations) {
      // Plain product — same rules as the original single-price flow.
      validateBatchAndDates(data, ctx);
      const mrp = Number(data.maximumRetailPrice);
      if (!mrp || mrp < 1) {
        ctx.addIssue({
          path: ["maximumRetailPrice"],
          code: "custom",
          message: "Required Field",
        });
      }

      const sale = Number(data.assignedPrice);
      if (!sale || sale < 1) {
        ctx.addIssue({
          path: ["assignedPrice"],
          code: "custom",
          message: "Required Field",
        });
      }

      if (
        data.taxRate === undefined ||
        data.taxRate === "" ||
        Number.isNaN(Number(data.taxRate))
      ) {
        ctx.addIssue({
          path: ["taxRate"],
          code: "custom",
          message: "Required Field",
        });
      }

      const stock = Number(data.stockQuantity);
      if (!Number.isInteger(stock) || stock < 1) {
        ctx.addIssue({
          path: ["stockQuantity"],
          code: "custom",
          message: "Required Field",
        });
      }

      if (mrp && sale && sale > mrp) {
        ctx.addIssue({
          path: ["assignedPrice"],
          code: "custom",
          message: "Sale price cannot exceed MRP",
        });
      }

      // 0 is allowed; only a missing value is rejected here
      // (negative values are already rejected by the field's min(0))
      if (
        data.isAvailableForCreditBuyers === true &&
        (data.creditSaleHikePercentage === undefined ||
          Number.isNaN(data.creditSaleHikePercentage))
      ) {
        ctx.addIssue({
          path: ["creditSaleHikePercentage"],
          code: "custom",
          message: "Credit Hike % is required",
        });
      }
    } else {
      // Variant product — at least one size must have pricing/stock filled in.
      const anyTouched = data.variations.some(
        (v) =>
          v.stockQuantity !== undefined &&
          v.stockQuantity !== null &&
          v.stockQuantity !== "",
      );

      if (!anyTouched) {
        ctx.addIssue({
          path: ["variations"],
          code: "custom",
          message: "Add pricing and stock for at least one size",
        });
      }
    }
  });
