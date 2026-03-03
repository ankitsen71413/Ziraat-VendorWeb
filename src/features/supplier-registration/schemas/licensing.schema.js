import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "application/pdf"];

export const licensingComplianceSchema = z.object({
  dealerLicenseNumber: z
    .string()
    .trim()
    .min(1, "Required Field")
    .min(5, "Enter Valid Licence Number")
    .regex(/^[A-Za-z0-9/-\s]+$/, "Invalid license number format"),

  licenseStartDate: z.string().min(1, "Required Field"),
  licenseExpiryDate: z.string().min(1, "Required Field"),

  licenseCopyUrl: z.union([
    z
      .instanceof(File, { message: "Required Field" })
      .refine(
        (file) => file.type === "application/pdf",
        "Only PDF files are allowed",
      )
      .refine(
        (file) => file.size <= MAX_FILE_SIZE,
        "File size must be less than 5MB",
      ),

    z.object({
      uri: z.string().url(),
      isRemote: z.literal(true),
    }),
  ]),

  gstNumber: z
    .string()
    .trim()
    .min(1, "Required Field")

    .toUpperCase()
    .refine(
      (val) =>
        !val || /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(val),
      "Enter valid GST number",
    ),

  panNumber: z
    .string()
    .trim()
    .min(1, "Required Field")

    .toUpperCase()
    .refine(
      (val) => !val || /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(val),
      "Enter valid PAN number",
    ),
});
