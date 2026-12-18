// import { z } from "zod";

// export const supportServicesSchema = z
//   .object({
//     advisorySupport: z.enum(["yes", "no"]).transform((val) => val === "yes"),

//     fieldStaffAvailable: z
//       .enum(["yes", "no"])
//       .transform((val) => val === "yes"),

//     fieldStaffCount: z.string().min(1, "Required Field"),
//     afterSalesService: z.string().min(1, "Required Field"),
//     deliveryRange: z.string().min(1, "Required Field"),

//     computerAvailable: z.enum(["yes", "no"]).transform((val) => val === "yes"),

//     vehicleAvailable: z.enum(["yes", "no"]).transform((val) => val === "yes"),
//   })
//   .superRefine((data, ctx) => {
//     if (
//       data.fieldStaffAvailable &&
//       (!data.fieldStaffCount || data.fieldStaffCount < 0)
//     ) {
//       ctx.addIssue({
//         path: ["fieldStaffCount"],
//         code: "custom",
//         message: "Number of Field Staff is Required",
//       });
//     }
//   });
import { z } from "zod";

export const supportServicesSchema = z
  .object({
    advisorySupport: z.enum(["yes", "no"]).transform((val) => val === "yes"),

    fieldStaffAvailable: z
      .enum(["yes", "no"])
      .transform((val) => val === "yes"),

    fieldStaffCount: z.string().optional(),

    afterSalesService: z.string().min(1, "Required Field"),
    // deliveryRange: z.string().min(1, "Required Field"),

    computerAvailable: z.enum(["yes", "no"]).transform((val) => val === "yes"),

    vehicleAvailable: z.enum(["yes", "no"]).transform((val) => val === "yes"),
  })
  .superRefine((data, ctx) => {
    if (data.fieldStaffAvailable) {
      if (!data.fieldStaffCount || data.fieldStaffCount.trim() === "") {
        ctx.addIssue({
          path: ["fieldStaffCount"],
          code: "custom",
          message: "Number of Field Staff is required",
        });
        return;
      }

      const count = Number(data.fieldStaffCount);

      if (Number.isNaN(count) || count < 0) {
        ctx.addIssue({
          path: ["fieldStaffCount"],
          code: "custom",
          message: "Enter a valid field staff count",
        });
      }
    }
  });
