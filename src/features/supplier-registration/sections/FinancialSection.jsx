import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import { Wallet } from "lucide-react";

export default function FinancialPaymentSection({ control, errors }) {
  return (
    <div
      className="
      bg-[var(--color-white)]
      rounded-2xl
      overflow-hidden

      border-0 shadow-none
      md:border md:border-[var(--color-gray)]
      md:shadow-sm

      px-0 py-4
      md:px-6 md:py-6
      lg:px-8 lg:py-8
    "
    >
      {/* Section Header */}
      <div className="mb-6 md:mb-8">
        <div className="flex flex-row items-start gap-4">
          {/* Icon */}
          <div className="p-2.5 md:p-3 bg-[var(--color-secondary)] bg-opacity-10 rounded-xl w-fit">
            <Wallet className="h-4 w-4 md:h-6 md:w-6 text-[var(--color-white)]" />
          </div>

          {/* Text */}
          <div>
            <h3 className="text-base md:text-lg  text-[var(--color-black)]">
              Payment Options
            </h3>
            <p className="text-xs md:text-sm text-[var(--color-black)]  mt-1 leading-snug md:leading-normal">
              Configure how you accept payments and offer credit to farmers.
            </p>
          </div>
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
        {/* 
        <SingleSelectInput
          control={control}
          name="sellingViaZiraat"
          modalLabel="Selling Via Ziraat"
          label="Selling Via Ziraat"
          placeholder="Select Option"
          options={[
            { value: "yes", label: "Yes" },
            { value: "no", label: "No" },
          ]}
          error={errors?.sellingViaZiraat?.message}
        /> */}
        <SingleSelectInput
          control={control}
          name="sellingViaZiraat"
          modalLabel="Selling Via Ziraat?"
          label="Selling Via Ziraat?"
          placeholder="Select Option"
          options={[
            { value: "yes", label: "Yes" },
            { value: "no", label: "No" },
          ]}
          error={errors?.sellingViaZiraat?.message}
        />
      </div>
      <p className="text-sm text-gray-500 mt-2">
        Accounts will only be visible if you are selling via Ziraat and have UPI
        payment enabled.
      </p>
    </div>
  );
}
