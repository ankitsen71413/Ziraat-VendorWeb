import { useFormContext, useWatch } from "react-hook-form";
import { useLocation } from "react-router-dom";

import FormFileInput from "@/components/shared/custom-inputs/FormFileInput";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import FormDateInput from "@/components/shared/custom-inputs/FormDateInput";

import {
  establishmentDocs,
  licenceOptions,
  pesticideDocs,
} from "../constants/constants";

export default function LicenseItem({ index, errors }) {

  const { control } = useFormContext();
  const location = useLocation();

  const editType =
    location.state?.editType;

  const editingLicense =
    location.state?.licenseData;

  const existingTypes =
    location.state?.existingLicenseTypes || [];

  const licenseData = useWatch({
    control,
    name: `licenses.${index}`,
  });

  /* ======================================
     ✅ FIX OPTION FILTERING
     Show current type in edit mode
  ====================================== */

  const filteredOptions =
    licenceOptions.filter((option) => {

      if (
        editType ===
        "particular-license"
      ) {

        if (
          option.value.toLowerCase() ===
          editingLicense?.licenseType?.toLowerCase()
        ) {
          return true;
        }

      }

      return !existingTypes.includes(
        option.value.toLowerCase()
      );

    });

  const licenseErrors =
    errors?.licenses?.[index] || {};

  const now = new Date();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const minExpiryDate =
    licenseData?.startDate && licenseData.startDate > todayStr
      ? licenseData.startDate
      : todayStr;

  return (

    <div className="space-y-6 md:space-y-8">

      {/* PRIMARY FIELDS */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">

        <SingleSelectInput
          name={`licenses.${index}.licenseType`}
          label="Licence Type"
          options={filteredOptions}
          error={licenseErrors?.licenseType?.message}
          required
        />

        <FormPhoneInput
          name={`licenses.${index}.licenseNumber`}
          label="Licence Number"
          required
          errors={licenseErrors?.licenseNumber?.message}
          type="licence"
        />

        <FormDateInput
          control={control}
          name={`licenses.${index}.startDate`}
          label="Licence Start Date"
          max={todayStr}
          error={licenseErrors?.startDate?.message}
        />

        <FormDateInput
          control={control}
          name={`licenses.${index}.expiryDate`}
          label="Licence Expiry Date"
          min={minExpiryDate}
          error={licenseErrors?.expiryDate?.message}
        />

        <div className="sm:col-span-2 lg:col-span-1">

          {/* ✅ MAIN LICENSE FILE FIX */}

          <FormFileInput
            name={`licenses.${index}.licenseDocument`}
            label="Upload Licence Copy"
            required
            accept=".pdf,.jpg,.jpeg,.png"
            error={licenseErrors?.licenseDocument?.message}

            /* enable download */

            showDownload={true}

          />

        </div>

      </div>


      {/* ===============================
          PESTICIDE DOCUMENTS
      =============================== */}

      {licenseData?.licenseType === "pesticide" && (

        <div className="border-t pt-6 space-y-4">

          <h4 className="font-semibold text-md text-[var(--color-primary)]">
            Documents for Pesticide
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">

            {pesticideDocs.map((doc) => (

              <FormFileInput
                key={doc.key}
                name={`licenses.${index}.documents.${doc.key}`}
                label={doc.label}
                optional={true}

                /* enable download */

                showDownload={true}

              />

            ))}

          </div>

        </div>

      )}


      {/* ===============================
          TRADE DOCUMENTS
      =============================== */}

      {licenseData?.licenseType === "trade" && (

        <div className="border-t pt-6 space-y-4">

          <h4 className="font-semibold text-md text-[var(--color-primary)]">
            Documents for Trade
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">

            {establishmentDocs.map((doc) => (

              <FormFileInput
                key={doc.key}
                name={`licenses.${index}.documents.${doc.key}`}
                label={doc.label}
                optional={true}

                /* enable download */

                showDownload={true}

              />

            ))}

          </div>

        </div>

      )}

    </div>

  );

}