import { useFormContext, useWatch } from "react-hook-form";
import FormInput from "@/components/shared/custom-inputs/FormInput";
import FormFileInput from "@/components/shared/custom-inputs/FormFileInput";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const licenceOptions = [
  { label: "Pesticide Dealer Licence", value: "pesticide" },
  { label: "Fertilizer Retail Licence", value: "fertilizer" },
  { label: "Trade Licence / Shops & Establishment Licence", value: "trade" },
];

const pesticideDocs = [
  { key: "principalAuth", label: "Principal Authorisation Certificate" },
  { key: "educationCert", label: "Education / Qualification Certificate" },
  { key: "affidavit", label: "Affidavit" },
  { key: "sitePlan", label: "Site Plan" },
];

export default function LicenseItem({ index, remove, total }) {
  const { control, setValue, formState } = useFormContext();

  // ✅ Safe hook usage
  const licenseData = useWatch({
    control,
    name: `licenses.${index}`,
  });

  const validateFile = (file) => {
    if (!file) return "This document is mandatory";

    // If your FormFileInput returns FileList
    const actualFile = file?.[0] || file;

    if (actualFile?.type !== "application/pdf")
      return "Only PDF files are allowed";

    if (actualFile?.size > MAX_FILE_SIZE) return "File size must be under 5MB";

    return true;
  };

  return (
    <div className="border rounded-xl p-5 space-y-6">
      <div className="grid md:grid-cols-3 gap-5">
        <SingleSelectInput
          name={`licenses.${index}.type`}
          label="Licence Type"
          options={licenceOptions}
        />

        <FormInput name={`licenses.${index}.number`} label="Licence Number" />

        <FormFileInput
          name={`licenses.${index}.file`}
          label="Upload Licence Copy"
          required
          accept=".pdf,application/pdf"
          validate={validateFile}
        />
      </div>

      {/* ================= PESTICIDE CONDITIONAL ================= */}
      {licenseData?.type === "pesticide" && (
        <div className="border-t pt-5 space-y-4">
          <h4 className="font-semibold text-sm">
            Mandatory Documents for Pesticide Licence
          </h4>

          <div className="grid md:grid-cols-2 gap-5">
            {pesticideDocs.map((doc) => {
              const fileValue = licenseData?.[doc.key];
              const actualFile = fileValue?.[0] || fileValue;

              return (
                <div key={doc.key} className="space-y-2">
                  <FormFileInput
                    name={`licenses.${index}.${doc.key}`}
                    label={doc.label}
                    required
                    accept=".pdf,application/pdf"
                    validate={validateFile}
                  />

                  {formState.errors?.licenses?.[index]?.[doc.key] && (
                    <p className="text-xs text-red-500">
                      {formState.errors.licenses[index][doc.key]?.message}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {total > 1 && (
        <button
          type="button"
          onClick={() => remove(index)}
          className="text-red-500 text-sm"
        >
          Remove Licence
        </button>
      )}
    </div>
  );
}
