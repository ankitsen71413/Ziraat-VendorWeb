// // import { z } from "zod";

// // const MAX_FILE_SIZE = 5 * 1024 * 1024;
// // const ALLOWED_TYPES = ["image/jpeg", "image/png", "application/pdf"];

// // export const licensingComplianceSchema = z.object({
// //   dealerLicenseNumber: z
// //     .string()
// //     .trim()
// //     .min(1, "Required Field")
// //     .min(5, "Enter Valid Licence Number")
// //     .regex(/^[A-Za-z0-9/-\s]+$/, "Invalid license number format"),

// //   licenseStartDate: z.string().min(1, "Required Field"),
// //   licenseExpiryDate: z.string().min(1, "Required Field"),

// //   licenseCopyUrl: z.union([
// //     z
// //       .instanceof(File, { message: "Required Field" })
// //       .refine(
// //         (file) => file.type === "application/pdf",
// //         "Only PDF files are allowed",
// //       )
// //       .refine(
// //         (file) => file.size <= MAX_FILE_SIZE,
// //         "File size must be less than 5MB",
// //       ),

// //     z.object({
// //       uri: z.string().url(),
// //       isRemote: z.literal(true),
// //     }),
// //   ]),

// //   gstNumber: z
// //     .string()
// //     .trim()
// //     .min(1, "Required Field")

// //     .toUpperCase()
// //     .refine(
// //       (val) =>
// //         !val || /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(val),
// //       "Enter valid GST number",
// //     ),

// //   panNumber: z
// //     .string()
// //     .trim()
// //     .min(1, "Required Field")

// //     .toUpperCase()
// //     .refine(
// //       (val) => !val || /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(val),
// //       "Enter valid PAN number",
// //     ),
// // });
// import { z } from "zod";

// const MAX_FILE_SIZE = 5 * 1024 * 1024;

// const fileSchema = z
//   .any()
//   .refine((file) => file, "Required Field")
//   .refine((file) => {
//     const actualFile = file?.[0] || file;
//     return actualFile?.type === "application/pdf";
//   }, "Only PDF files are allowed")
//   .refine((file) => {
//     const actualFile = file?.[0] || file;
//     return actualFile?.size <= MAX_FILE_SIZE;
//   }, "File size must be less than 5MB");

// export const licensingComplianceSchema = z.object({
//   gstNumber: z
//     .string()
//     .trim()
//     .min(1, "Required Field")
//     .toUpperCase()
//     .refine(
//       (val) => /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(val),
//       "Enter valid GST number",
//     ),

//   panNumber: z
//     .string()
//     .trim()
//     .min(1, "Required Field")
//     .toUpperCase()
//     .refine(
//       (val) => /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(val),
//       "Enter valid PAN number",
//     ),

//   licenseStartDate: z.string().min(1, "Required Field"),
//   licenseExpiryDate: z.string().min(1, "Required Field"),

//   licenses: z
//     .array(
//       z
//         .object({
//           type: z.string().min(1, "Select Licence Type"),
//           number: z.string().min(1, "Required Field"),
//           file: fileSchema,

//           principalAuth: z.any().optional(),
//           educationCert: z.any().optional(),
//           affidavit: z.any().optional(),
//           sitePlan: z.any().optional(),
//         })
//         .superRefine((data, ctx) => {
//           if (data.type === "pesticide") {
//             if (!data.principalAuth) {
//               ctx.addIssue({
//                 path: ["principalAuth"],
//                 code: "custom",
//                 message: "Required Field",
//               });
//             }

//             if (!data.educationCert) {
//               ctx.addIssue({
//                 path: ["educationCert"],
//                 code: "custom",
//                 message: "Required Field",
//               });
//             }

//             if (!data.affidavit) {
//               ctx.addIssue({
//                 path: ["affidavit"],
//                 code: "custom",
//                 message: "Required Field",
//               });
//             }

//             if (!data.sitePlan) {
//               ctx.addIssue({
//                 path: ["sitePlan"],
//                 code: "custom",
//                 message: "Required Field",
//               });
//             }
//           }
//         }),
//     )
//     .min(1, "At least one licence is required"),
// });
import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/jpg",
  "image/png",
];

/* ---------------- FILE VALIDATION ---------------- */

const fileSchema = z
  .any()
  .refine((file) => file, "Required Field")
  .refine((file) => {
    const actualFile = file?.[0] || file;
    return ALLOWED_TYPES.includes(actualFile?.type);
  }, "Only PDF or Image files are allowed")
  .refine((file) => {
    const actualFile = file?.[0] || file;
    return actualFile?.size <= MAX_FILE_SIZE;
  }, "File size must be less than 5MB");

/* ---------------- MAIN SCHEMA ---------------- */

export const licensingComplianceSchema = z.object({
  /* ---------- GST ---------- */
  gstNumber: z
    .string()
    .trim()
    .min(1, "Required Field")
    .toUpperCase()
    .refine(
      (val) => /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(val),
      "Enter valid GST number",
    ),

  /* ---------- PAN ---------- */
  panNumber: z
    .string()
    .trim()
    .min(1, "Required Field")
    .toUpperCase()
    .refine(
      (val) => /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(val),
      "Enter valid PAN number",
    ),

  /* ---------- LICENCE DATES ---------- */
  licenseStartDate: z.string().min(1, "Required Field"),
  licenseExpiryDate: z.string().min(1, "Required Field"),

  /* ---------- LICENCES ARRAY ---------- */
  licenses: z
    .array(
      z
        .object({
          type: z.string().min(1, "Select Licence Type"),
          number: z.string().min(1, "Required Field"),
          file: fileSchema,

          /* Optional documents */
          principalAuth: z.any().optional(),
          educationCert: z.any().optional(),
          affidavit: z.any().optional(),
          sitePlan: z.any().optional(),
        })
        .superRefine((data, ctx) => {
          /* ---------- PESTICIDE LICENCE ---------- */
          if (data.type === "pesticide") {
            if (!data.principalAuth) {
              ctx.addIssue({
                path: ["principalAuth"],
                code: "custom",
                message: "Required Field",
              });
            }

            if (!data.educationCert) {
              ctx.addIssue({
                path: ["educationCert"],
                code: "custom",
                message: "Required Field",
              });
            }
          }

          /* ---------- TRADE LICENCE ---------- */
          if (data.type === "trade") {
            if (!data.affidavit) {
              ctx.addIssue({
                path: ["affidavit"],
                code: "custom",
                message: "Required Field",
              });
            }

            if (!data.sitePlan) {
              ctx.addIssue({
                path: ["sitePlan"],
                code: "custom",
                message: "Required Field",
              });
            }
          }
        }),
    )
    .min(1, "At least one licence is required"),
});
