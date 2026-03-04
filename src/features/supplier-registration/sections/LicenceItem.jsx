import { useFormContext, useWatch } from "react-hook-form";
import { X } from "lucide-react";
import FormFileInput from "@/components/shared/custom-inputs/FormFileInput";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import FormDateInput from "@/components/shared/custom-inputs/FormDateInput";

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

export default function LicenseItem({
  index,
  remove,
  total,
  errors,
  startDate,
  expiryDate,
  today,
}) {
  const { control } = useFormContext();

  const licenseData = useWatch({
    control,
    name: `licenses.${index}`,
  });

  const licenseErrors = errors?.licenses?.[index] || {};

  return (
    <div className="relative py-5 space-y-6">
      {index !== 0 && (
        <button
          type="button"
          onClick={() => remove(index)}
          className="absolute top-3 right-3 text-red-500 hover:text-red-700 transition"
        >
          <X size={18} />
        </button>
      )}

      <div className="grid md:grid-cols-3 gap-5">
        <SingleSelectInput
          name={`licenses.${index}.type`}
          label="Licence Type"
          options={licenceOptions}
          error={licenseErrors?.type?.message}
        />

        <FormPhoneInput
          name={`licenses.${index}.number`}
          label="Licence Number"
          required
          errors={licenseErrors?.number}
          type="licence"
        />

        <div className="col-span-1">
          <FormDateInput
            name="licenseStartDate"
            label="Licence Start Date"
            errors={errors?.licenseStartDate?.message}
          />
        </div>

        <div className="col-span-1">
          <FormDateInput
            name="licenseExpiryDate"
            label="Licence Expiry Date"
            errors={errors?.licenseExpiryDate?.message}
            min={startDate || today}
          />
        </div>

        <FormFileInput
          name={`licenses.${index}.file`}
          label="Upload Licence Copy"
          required
          accept=".pdf"
          error={licenseErrors?.file?.message}
        />
      </div>

      {licenseData?.type === "pesticide" && (
        <div className="border-t pt-5 space-y-4">
          <h4 className="font-semibold text-md mb-8">
            Mandatory Documents for Pesticide Licence
          </h4>

          <div className="grid md:grid-cols-2 gap-5">
            {pesticideDocs.map((doc) => (
              <FormFileInput
                key={doc.key}
                name={`licenses.${index}.${doc.key}`}
                label={doc.label}
                required
                accept=".pdf"
                error={licenseErrors?.[doc.key]?.message}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
