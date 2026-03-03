// import { z } from "zod";

// export const financialPaymentSchema = z.object({
// sellingViaZiraat: z.enum(["yes", "no"], {
//     required_error: "Required Field",
//   }),

//   upiAvailable: z.enum(["yes", "no"], {
//     required_error: "Required Field",
//   }),

//   creditFacility: z.enum(["yes", "no"], {
//     required_error: "Required Field",
//   }),
// });

import { z } from "zod";

export const financialPaymentSchema = z
  .object({
    upiAvailable: z.enum(["yes", "no"], {
      required_error: "Required Field",
    }),

    creditFacility: z.enum(["yes", "no"], {
      required_error: "Required Field",
    }),

    sellingViaZiraat: z.enum(["yes", "no"], {
      required_error: "Required Field",
    }),

    ziraatCreditFacility: z.enum(["yes", "no"]).optional(),

    averageMonthlyCashSales: z.coerce
      .number({
        required_error: "Required Field",
        invalid_type_error: "Enter valid amount",
      })
      .min(1, "Required Field"),

    averageMonthlyCreditSales: z.coerce
      .number({
        invalid_type_error: "Enter valid amount",
      })
      .optional(),
  })
  .superRefine((data, ctx) => {
    if (data.creditFacility === "yes") {
      if (
        data.averageMonthlyCreditSales === undefined ||
        data.averageMonthlyCreditSales < 1
      ) {
        ctx.addIssue({
          path: ["averageMonthlyCreditSales"],
          message: "Required Field",
        });
      }
    }

    if (data.creditFacility === "no") {
      if (
        data.averageMonthlyCreditSales &&
        data.averageMonthlyCreditSales > 0
      ) {
        ctx.addIssue({
          path: ["averageMonthlyCreditSales"],
          message: "Must be 0 if credit disabled",
        });
      }
    }

    if (data.sellingViaZiraat === "yes" && !data.ziraatCreditFacility) {
      ctx.addIssue({
        path: ["ziraatCreditFacility"],
        message: "Required Field",
      });
    }
  });
