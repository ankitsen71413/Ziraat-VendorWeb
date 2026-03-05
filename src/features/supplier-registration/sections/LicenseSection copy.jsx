import ContentWrapper from "@/components/shared/ContentWrapper";
import FormDateInput from "@/components/shared/custom-inputs/FormDateInput";
import FormFileInput from "@/components/shared/custom-inputs/FormFileInput";
import FormInput from "@/components/shared/custom-inputs/FormInput";
import { FileText } from "lucide-react";
import { useEffect } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";

export default function LicenseSection({ errors }) {
  const { control, setValue } = useFormContext();

  const startDate = useWatch({ control, name: "licenseStartDate" });
  const expiryDate = useWatch({ control, name: "licenseExpiryDate" });

  useEffect(() => {
    if (!startDate || !expiryDate) return;

    if (new Date(startDate) > new Date(expiryDate)) {
      setValue("licenseExpiryDate", "", {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
  }, [startDate, expiryDate, setValue]);

  const today = new Date().toISOString().split("T")[0];
  return (
    <section
      className="
      w-full
      rounded-2xl
      bg-[var(--color-white)]
      overflow-hidden

      border-0 shadow-none
      md:border md:border-[var(--color-gray)]
      md:shadow-sm

      px-0 py-4
      md:px-6 md:py-6
      lg:px-8 lg:py-8
    "
    >
      <div className="mb-6 md:mb-8 border-b border-[var(--color-gray)] pb-3 md:pb-4">
        <div className="flex flex-row items-start gap-4">
          <div className="p-2.5 md:p-3 bg-[var(--color-secondary)] bg-opacity-10 rounded-xl w-fit">
            <FileText className="h-4 w-4 md:h-6 md:w-6 text-[var(--color-white)]" />
          </div>

          <div>
            <h2 className="text-base md:text-lg font-semibold text-[var(--color-black)]">
              Legal Documents
            </h2>
            <p className="mt-1 text-xs md:text-sm text-[var(--color-black)] leading-snug md:leading-normal">
              Ensure all dates and numbers match your official documents.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="col-span-1">
          <FormPhoneInput
            name="dealerLicenseNumber"
            label="Dealer Licence Number"
            type="licence"
            errors={errors?.dealerLicenseNumber?.message}
            required={true}
          />
        </div>

        <div className="col-span-1">
          <FormPhoneInput
            name="gstNumber"
            label="GST Number"
            type="gst"
            errors={errors?.gstNumber?.message}
            required
          />
        </div>

        <div className="col-span-1">
          <FormPhoneInput
            name="panNumber"
            label="PAN Number"
            type="pan"
            required={false}
            errors={errors?.panNumber?.message}
            required
          />
        </div>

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

        <div className="col-span-1 sm:col-span-2 lg:col-span-1">
          <FormFileInput
            name="licenseCopyUrl"
            label="Upload Licence Copy"
            error={errors?.licenseCopyUrl?.message}
            required={true}
            accept=".pdf,application/pdf"
          />
          <p className="mt-1 text-xs text-gray-500">
            Only PDF files are allowed. Maximum file size: 5MB.
          </p>
        </div>
      </div>
    </section>
  );
}
