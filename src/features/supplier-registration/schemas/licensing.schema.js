import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "application/pdf"];

export const licensingComplianceSchema = z.object({
  dealerLicenseNumber: z.string().min(1, "Required Field"),
  licenseStartDate: z.string().min(1, "Required Field"),
  licenseExpiryDate: z.string().min(1, "Required Field"),

  // licenseCopyUrl: z
  //   .instanceof(File, { message: "License file is required" })
  //   .refine(
  //     (file) => ["application/pdf"].includes(file.type),
  //     "Only PDF files are allowed",
  //   )
  //   .refine(
  //     (file) => file.size <= 5 * 1024 * 1024,
  //     "File size must be less than 5MB",
  //   ),
  licenseCopyUrl: z
    .union([
      // Case 1: New file upload
      z
        .instanceof(File)
        .refine(
          (file) => file.type === "application/pdf",
          "Only PDF files are allowed",
        )
        .refine(
          (file) => file.size <= 5 * 1024 * 1024,
          "File size must be less than 5MB",
        ),

      // Case 2: Existing remote file
      z.object({ uri: z.string().url(), isRemote: z.literal(true) }),
    ])
    .refine((val) => val !== null && val !== undefined, "Required Field"),

  gstNumber: z.string().optional().or(z.literal("")),
  panNumber: z.string().optional().or(z.literal("")),
});
