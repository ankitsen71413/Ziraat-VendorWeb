import { useEffect } from "react";
import { useFormContext, useWatch } from "react-hook-form";

import ChipInput from "@/components/shared/form/inputs/ChipInput";
import FormInput from "@/components/shared/custom-inputs/FormInput";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import { TrendingUp } from "lucide-react";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import CreatableMultiSelectInput from "@/components/shared/custom-inputs/CreatableMultiSelectInput";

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
      {/* Section Header */}
      <div className="mb-6 md:mb-8 border-b border-[var(--color-gray)] pb-3 md:pb-4">
        <div className="flex flex-row items-start gap-4">
          {/* Icon */}
          <div className="p-2.5 md:p-3 bg-[var(--color-secondary)] bg-opacity-10 rounded-xl w-fit">
            <TrendingUp className="h-5 w-5 md:h-6 md:w-6 text-[var(--color-white)]" />
          </div>

          {/* Text */}
          <div>
            <h2 className="text-base md:text-lg  text-[var(--color-black)]">
              Business Metrics & Logistics
            </h2>
            <p className="mt-1 text-xs md:text-sm text-[var(--color-black)] leading-snug md:leading-normal">
              Define your operational capacity and service reach.
            </p>
          </div>
        </div>
      </div>

      {/* Form Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {/* Business Experience */}
        <div className="col-span-1">
          <FormPhoneInput
            name="yearsInBusiness"
            label="Years in Business"
            type="age"
            errors={errors?.yearsInBusiness?.message}
            required
          />
        </div>
        {/* Sales Volume */}
        {/* <div className="col-span-1">
          <FormPhoneInput
            control={control}
            name="avgMonthlySalesVolume"
            label="Avg. Monthly Sales (optional)"
            placeholder="Avg. Monthly Sales"
            type="pincode"
            errors={errors?.avgMonthlySalesVolume?.message}
            optional
          />
        </div> */}
        {/* <div className="col-span-1">
          <FormPhoneInput
            control={control}
            name="AverageCreditRecoveryPeriodInMonths"
            label="Average Credit Recovery Period In (Months)  "
            placeholder="e.g. 1,45,000"
            type="pincode"
            errors={errors?.AverageCreditRecoveryPeriodInMonths?.message}
            required
          />
        </div>{" "}
        <div className="col-span-1">
          <FormPhoneInput
            control={control}
            name="NoOfRegularCreditCustomersOrBuyers"
            label=" No of Regular Credit Customers/Buyers"
            placeholder="e.g. 45"
            type="pincode"
            errors={errors?.NoOfRegularCreditCustomersOrBuyers?.message}
            required
          />
        </div> */}
        <div className="col-span-1">
          <CreatableMultiSelectInput
            control={control}
            name="companyTieups"
            label="Company Tie-ups (if any)"
            placeholder="Type company name (e.g. Ziraat)"
            error={errors?.companyTieups}
            optional
          />
        </div>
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
        {deliveryServiceAvailable === "yes" && (
          <div className="col-span-1">
            <CreatableMultiSelectInput
              control={control}
              name="serviceArea"
              label="Service Delivery Areas"
              placeholder="Type area name (e.g. Downtown)"
              error={errors?.serviceArea}
              required
            />
          </div>
        )}
        <div />
      </div>
    </section>
  );
}
