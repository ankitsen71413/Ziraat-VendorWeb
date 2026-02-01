import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "application/pdf"];

export const licensingComplianceSchema = z.object({
  dealerLicenseNumber: z.string().min(1, "Required Field"),
  licenseStartDate: z.string().min(1, "Required Field"),
  licenseExpiryDate: z.string().min(1, "Required Field"),

 licenseCopyUrl: z
  .instanceof(File, { message: "License file is required" })
  .refine(
    (file) =>
      ["image/jpeg", "image/png", "application/pdf"].includes(file.type),
    "Only PDF, JPG, or PNG files are allowed"
  )
  .refine(
    (file) => file.size <= 5 * 1024 * 1024,
    "File size must be less than 5MB"
  ),


  gstNumber: z.string().optional().or(z.literal("")),
  panNumber: z.string().optional().or(z.literal("")),
});
