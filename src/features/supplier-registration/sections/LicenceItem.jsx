import { useFormContext, useWatch } from "react-hook-form";
import { Trash, Trash2, X } from "lucide-react";
import FormFileInput from "@/components/shared/custom-inputs/FormFileInput";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import FormDateInput from "@/components/shared/custom-inputs/FormDateInput";
import {
  establishmentDocs,
  licenceOptions,
  pesticideDocs,
} from "../constants/constants";

export default function LicenseItem({
  index,
  remove,
  errors,
  startDate,
  today,
}) {
  const { control } = useFormContext();

  const licenseData = useWatch({
    control,
    name: `licenses.${index}`,
  });

  const licenseErrors = errors?.licenses?.[index] || {};

  return (
    <div className="relative py-5 space-y-6 cs-card mb-12">
      {index !== 0 && (
        <button
          type="button"
          onClick={() => remove(index)}
          className="absolute top-3 right-3 text-red-500 hover:text-red-700 transition"
        >
          <Trash2 size={18} />
        </button>
      )}
      <div className="grid md:grid-cols-3 gap-5">
        <SingleSelectInput
          name={`licenses.${index}.licenseType`}
          label="Licence Type"
          options={licenceOptions}
          error={licenseErrors?.type?.message}
        />

        <FormPhoneInput
         name={`licenses.${index}.licenseNumber`}
          label="Licence Number"
          required
          errors={licenseErrors?.number}
          type="licence"
        />

        <div className="col-span-1">
          <FormDateInput
            name={`licenses.${index}.startDate`}
            label="Licence Start Date"
            errors={errors?.licenseStartDate?.message}
          />
        </div>

        <div className="col-span-1">
          <FormDateInput
            name={`licenses.${index}.expiryDate`}
            label="Licence Expiry Date"
            errors={errors?.licenseExpiryDate?.message}
            min={startDate || today}
          />
        </div>

        <FormFileInput
        name={`licenses.${index}.licenseDocument`}
          label="Upload Licence Copy"
          required
          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
          error={licenseErrors?.file?.message}
        />
      </div>
      {licenseData?.licenseType === "pesticide" && (
        <div className="border-t pt-5 space-y-4">
          <h4 className="font-semibold text-md mb-8">
            Mandatory Documents for Pesticide Licence
          </h4>

          <div className="grid md:grid-cols-2 gap-5">
            {pesticideDocs.map((doc) => (
              <FormFileInput
                key={doc.key}
                 name={`licenses.${index}.documents.${doc.key}`}
                label={doc.label}
                required
                accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                error={licenseErrors?.[doc.key]?.message}
              />
            ))}
          </div>
        </div>
      )}{" "}
      {licenseData?.licenseType === "trade" && (
        <div className="border-t pt-5 space-y-4">
          <h4 className="font-semibold text-md mb-8">
            Mandatory Documents for Trade Licence
          </h4>

          <div className="grid md:grid-cols-2 gap-5">
            {establishmentDocs.map((doc) => (
              <FormFileInput
                key={doc.key}
                  name={`licenses.${index}.documents.${doc.key}`}
                label={doc.label}
                required
                accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                error={licenseErrors?.[doc.key]?.message}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
