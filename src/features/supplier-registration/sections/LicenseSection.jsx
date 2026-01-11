// LicenseSection.jsx

import ContentWrapper from "@/components/shared/ContentWrapper";
import FormDateInput from "@/components/shared/custom-inputs/FormDateInput";
import FormInput from "@/components/shared/custom-inputs/FormInput";

export default function LicenseSection({ control, errors }) {
  return (
    <ContentWrapper topSpacing>
      <section className="w-full rounded-xl border border-gray-200 bg-white p-4 sm:p-6 lg:p-8">
        {/* Section Header */}
        <div className="mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
            License & Compliance
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Provide your dealer license and tax-related details
          </p>
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* Dealer License Number */}
          <FormInput
            control={control}
            name="dealerLicenseNumber"
            label="Dealer License Number"
            type="text"
            errors={errors?.dealerLicenseNumber?.message}
          />

          {/* License Start Date */}
          <FormDateInput
            control={control}
            name="licenseStartDate"
            label="License Start Date"
            errors={errors?.licenseStartDate?.message}
          />

          {/* License Expiry Date */}
          <FormDateInput
            control={control}
            name="licenseExpiryDate"
            label="License Expiry Date"
            errors={errors?.licenseExpiryDate?.message}
          />

          {/* GST Number */}
          <FormInput
            control={control}
            name="gstNumber"
            label="GST Number"
            type="text"
            errors={errors?.gstNumber?.message}
          />

          {/* PAN Number */}
          <FormInput
            control={control}
            name="panNumber"
            label="PAN Number"
            type="text"
            optional
            errors={errors?.panNumber?.message}
          />
        </div>
      </section>
    </ContentWrapper>
  );
}
