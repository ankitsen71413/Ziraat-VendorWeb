import { z } from "zod";

/* =====================================================
   CONFIG
===================================================== */

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

const ALLOWED_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/jpg",
];

/* =====================================================
   FILE SCHEMA (STRICT 5MB)
===================================================== */

const fileSchema = z
  .any()
  .optional()
  .refine((file) => {
    if (!file) return true;

    const actualFile = file?.file || file;

    // allow server already-uploaded files
    if (actualFile?.isRemote) return true;

    return actualFile instanceof File || actualFile?.size !== undefined;
  }, "Invalid file")
  .refine((file) => {
    if (!file) return true;

    const actualFile = file?.file || file;

    if (actualFile?.isRemote) return true;

    return actualFile?.size <= MAX_FILE_SIZE;
  }, "File size must be less than 5MB")
  .refine((file) => {
    if (!file) return true;

    const actualFile = file?.file || file;

    if (actualFile?.isRemote) return true;

    return ALLOWED_TYPES.includes(actualFile?.type);
  }, "Only PDF or Image files allowed");

/* =====================================================
   LICENSE OBJECT SCHEMA
===================================================== */

const getTodayDateString = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

const licenseObjectSchema = z
  .object({
    /* ---------- TYPE ---------- */
    licenseType: z.string().min(1, "Required Field"),

    /* ---------- NUMBER ---------- */
    licenseNumber: z.string().min(1, "Required Field"),

    /* ---------- DATES ---------- */
    startDate: z.string().min(1, "Required Field"),
    expiryDate: z.string().min(1, "Required Field"),

    /* ---------- MAIN DOCUMENT ---------- */
    licenseDocument: fileSchema.refine((file) => !!file, "Required Field"),

    /* ---------- OPTIONAL DOCUMENTS ---------- */
    documents: z
      .object({
        principalAuth: fileSchema,
        educationCert: fileSchema,
        affidavit: fileSchema,
        sitePlan: fileSchema,
      })
      .optional(),
  })

  /* =====================================================
     CONDITIONAL VALIDATION
  ===================================================== */
  .superRefine((data, ctx) => {
    const todayStr = getTodayDateString();

    if (data.startDate && data.startDate > todayStr) {
      ctx.addIssue({
        path: ["startDate"],
        code: "custom",
        message: "Start date cannot be after today",
      });
    }

    if (data.expiryDate && data.expiryDate < todayStr) {
      ctx.addIssue({
        path: ["expiryDate"],
        code: "custom",
        message: "Expiry date cannot be before today",
      });
    } else if (data.startDate && data.expiryDate && data.expiryDate <= data.startDate) {
      ctx.addIssue({
        path: ["expiryDate"],
        code: "custom",
        message: "Expiry date must be after start date",
      });
    }

    /* ---------- FUTURE RULES (OPTIONAL) ---------- */
    // You can enable based on licenseType if needed
  });

/* =====================================================
   MAIN SCHEMA
===================================================== */

export const licenseSchema = z.object({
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

  /* ---------- LICENSES ---------- */
  licenses: z.array(licenseObjectSchema).optional(),
});
