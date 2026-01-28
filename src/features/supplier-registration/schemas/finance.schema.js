import { z } from "zod";



export const financialPaymentSchema = z.object({
sellingViaZiraat: z.enum(["yes", "no"], {
    required_error: "Required Field",
  }),

  upiAvailable: z.enum(["yes", "no"], {
    required_error: "Required Field",
  }),

  creditFacility: z.enum(["yes", "no"], {
    required_error: "Required Field",
  }),
});


// export const financialPaymentSchema = z
//   .object({
//     sellingViaZiraat: z.boolean(),

//     bankDetails: z
//       .object({
//         accountHolder: z.string().min(1, "Account Holder Name is required"),
//         accountNumber: z
//           .string()
//           .regex(/^[0-9]{9,18}$/, "Enter a valid Account Number"),
//         ifsc: z
//           .string()
//           .regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Enter a valid IFSC Code"),
//         bankName: z.string().min(1, "Bank Name is required"),
//         branchName: z.string().min(1, "Branch Name is required"),
//       })
//       .optional(),

//     upiAvailable: z.enum(["yes", "no"], {
//       required_error: "Required Field",
//     }),

//     creditFacility: z.enum(["yes", "no"], {
//       required_error: "Required Field",
//     }),
//   })
//   .superRefine((data, ctx) => {
//     if (data.sellingViaZiraat && !data.bankDetails) {
//       ctx.addIssue({
//         path: ["bankDetails"],
//         message: "Bank details are required if selling via ZIRAAT",
//       });
//     }
//   });
