import ContentWrapper from "@/components/shared/ContentWrapper";
import FormDateInput from "@/components/shared/custom-inputs/FormDateInput";
import FormFileInput from "@/components/shared/custom-inputs/FormFileInput";
import FormInput from "@/components/shared/custom-inputs/FormInput";

export default function LicenseSection({  errors }) {
  return (
    <section className="w-full rounded-2xl border border-[var(--color-gray)] bg-[var(--color-white)] shadow-sm p-6 sm:p-8">
      
      {/* Section Header */}
      <div className="mb-8 border-b border-[var(--color-gray)] pb-4">
        <h2 className="text-lg font-semibold text-[var(--color-black)]">
          Legal Documents
        </h2>
        <p className="mt-1 text-sm text-[var(--color-black)] opacity-60">
          Ensure all dates and numbers match your official documents.
        </p>
      </div>

      {/* Form Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        
        {/* Dealer License Number */}
        <div className="col-span-1">
          <FormInput
            name="dealerLicenseNumber"
            label="Dealer License Number"
            type="text"
            errors={errors?.dealerLicenseNumber?.message}
          />
        </div>

        {/* GST Number */}
        <div className="col-span-1">
          <FormInput
            name="gstNumber"
            label="GST Number"
            type="text"
            errors={errors?.gstNumber?.message}
          />
        </div>

        {/* PAN Number */}
        <div className="col-span-1">
          <FormInput
            name="panNumber"
            label="PAN Number"
            type="text"
            required={false}
            errors={errors?.panNumber?.message}
          />
        </div>

        {/* License Start Date */}
        <div className="col-span-1">
          <FormDateInput
            name="licenseStartDate"
            label="License Start Date"
            errors={errors?.licenseStartDate?.message}
          />
        </div>

        {/* License Expiry Date */}
        <div className="col-span-1">
          <FormDateInput
            name="licenseExpiryDate"
            label="License Expiry Date"
            errors={errors?.licenseExpiryDate?.message}
          />
        </div>

        {/* License File Upload - Spans full width on mobile, 1 col on large */}
        <div className="col-span-1 sm:col-span-2 lg:col-span-1">
          <FormFileInput
            name="licenseCopyUrl"
            label="Upload License Copy"
            error={errors?.licenseCopyUrl?.message}
          />
        </div>

      </div>
    </section>
  );
}
