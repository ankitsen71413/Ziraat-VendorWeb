import { useEffect } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";

import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import ToggleInput from "@/components/shared/form/inputs/ToggleInput";
import { Wallet } from "lucide-react";

export default function FinancialPaymentSection({ control, errors }) {
  const sellingViaZiraat = useWatch({
    control,
    name: "sellingViaZiraat",
    defaultValue: false,
  });

  const { setValue } = useFormContext();

  // ✅ KEEP RESET / UPDATE LOGIC
  useEffect(() => {
    if (!sellingViaZiraat) {
      setValue("bankDetails", undefined, { shouldValidate: true });
    }
  }, [sellingViaZiraat, setValue]);

return (
    <div className="bg-[var(--color-white)] rounded-2xl border border-[var(--color-gray)] shadow-sm overflow-hidden">
      
      <div className="p-6 sm:p-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-8">
          <div className="p-3 bg-[var(--color-secondary)] bg-opacity-10 rounded-xl w-fit">
            <Wallet className="h-6 w-6 text-[var(--color-white)]" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[var(--color-black)]">
              Payment Options
            </h3>
            <p className="text-sm text-[var(--color-black)] opacity-60 mt-1">
              Configure how you accept payments and offer credit to farmers.
            </p>
          </div>
        </div>

        {/* Inputs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
          <SingleSelectInput
            control={control}
            name="upiAvailable"
            modalLabel="Digital Payment"
            label="Accept UPI / Digital Payments?"
            placeholder="Select Option"
            options={[
              { value: "yes", label: "Yes, Available" },
              { value: "no", label: "No, Cash Only" },
            ]}
            error={errors?.upiAvailable?.message}
          />

          <SingleSelectInput
            control={control}
            name="creditFacility"
            modalLabel="Credit Facility"
            label="Offer Credit to Farmers?"
            placeholder="Select Option"
            options={[
              { value: "yes", label: "Yes, Available" },
              { value: "no", label: "No" },
            ]}
            error={errors?.creditFacility?.message}
          />
        </div>

        {/* Note: The Ziraat Marketplace section was commented out in your original code, 
            so I have excluded it from the UI return block as requested. */}
      
      </div>
    </div>
  );
}
