import { useEffect } from "react";
import { useFormContext, useWatch } from "react-hook-form";

import ChipInput from "@/components/shared/form/inputs/ChipInput";
import FormInput from "@/components/shared/custom-inputs/FormInput";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";

export default function OperationalSection({ control, errors }) {
  const { setValue } = useFormContext();

  const deliveryServiceAvailable = useWatch({
    control,
    name: "deliveryServiceAvailable",
  });

  useEffect(() => {
    if (deliveryServiceAvailable === "no") {
      setValue("serviceArea", []);
    }
  }, [deliveryServiceAvailable, setValue]);

return (
    <section className="w-full rounded-2xl border border-[var(--color-gray)] bg-[var(--color-white)] shadow-sm p-6 sm:p-8">
      
      {/* Section Header */}
      <div className="mb-8 border-b border-[var(--color-gray)] pb-4">
        <h2 className="text-lg font-bold text-[var(--color-black)]">
          Business Metrics & Logistics
        </h2>
        <p className="mt-1 text-sm text-[var(--color-black)] opacity-60">
          Define your operational capacity and service reach.
        </p>
      </div>

      {/* Form Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        
        {/* Business Experience */}
        <div className="col-span-1">
          <FormInput
            control={control}
            name="yearsInBusiness"
            label="Years in Business"
            type="number" // Changed to number input for better UX
            errors={errors?.yearsInBusiness?.message}
          />
        </div>

        {/* Sales Volume */}
        <div className="col-span-1">
          <FormInput
            control={control}
            name="avgMonthlySalesVolume"
            label="Avg. Monthly Sales Volume"
            type="number"
            errors={errors?.avgMonthlySalesVolume?.message}
            optional
          />
        </div>

        {/* Company Tie-ups (Full Width) */}
        <div className="col-span-1 sm:col-span-2">
          <ChipInput
            control={control}
            name="companyTieups"
            label="Company Associations / Tie-ups"
            placeholder="Type company name and press Enter..."
            error={errors?.companyTieups}
          />
        </div>

        {/* Divider for Logistics */}
        <div className="col-span-1 sm:col-span-2 my-2 border-t border-[var(--color-gray)] border-dashed opacity-50" />

        {/* Delivery Toggle */}
        <div className="col-span-1">
          <SingleSelectInput
            control={control}
            name="deliveryServiceAvailable"
            label="Delivery Service Available?"
            modalLabel="Delivery Service"
            options={[
              { value: "yes", label: "Yes, Available" },
              { value: "no", label: "No" },
            ]}
            error={errors?.deliveryServiceAvailable}
          />
        </div>

        {/* Service Areas (Conditional) */}
        {deliveryServiceAvailable === "yes" && (
          <div className="col-span-1 sm:col-span-2 animate-in fade-in slide-in-from-top-2 duration-300">
            <ChipInput
              control={control}
              name="serviceArea"
              label="Service Delivery Areas"
              placeholder="Type area name (e.g. Downtown) and press Enter..."
              error={errors?.serviceArea}
              required
            />
          </div>
        )}

      </div>
    </section>
  );
}
