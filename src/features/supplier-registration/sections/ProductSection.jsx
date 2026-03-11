// ProductSection.jsx
import MultiSelectInput from "@/components/shared/custom-inputs/MultiSelectInput";
import { useFieldArray, useWatch } from "react-hook-form";
import ContentWrapper from "@/components/shared/ContentWrapper";
import FormInput from "@/components/shared/custom-inputs/FormInput";
import { Boxes, PlusCircle, PlusIcon, Trash2 } from "lucide-react";
import CreatableMultiSelectInput from "@/components/shared/custom-inputs/CreatableMultiSelectInput";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";

export default function ProductSection({ register, errors, control }) {
  // Static fallback options
  const STATIC_INPUTS = [
    "Pesticides",
    "Fungicides",
    "Herbicides",
    "Fertilizers",
    "Biopesticides",
    "Growth Regulators",
    "Equipment",
  ].map((x) => ({ label: x, value: x }));

  const STATIC_BRANDS = ["BAYER", "UPL", "FIL", "BASF"].map((x) => ({
    label: x,
    value: x,
  }));

  // Watch major brands
  const majorBrands = useWatch({ control, name: "majorBrands" });

  // Field array for custom inputs
  const { fields, append, remove } = useFieldArray({
    control,
    name: "customInputs",
  });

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
            <Boxes className="h-5 w-5 md:h-6 md:w-6 text-[var(--color-white)]" />
          </div>

          {/* Text */}
          <div>
            <h2 className="text-base md:text-lg  text-[var(--color-black)]">
              Inventory Details
            </h2>
            <p className="mt-1 text-xs md:text-sm text-[var(--color-black)] opacity-60 leading-snug md:leading-normal">
              Select the types of inputs and brands you currently stock.
            </p>
          </div>
        </div>
      </div>
      {/* Main Form Grid */}
      <div className="grid grid-cols-1 gap-5 md:gap-6 sm:grid-cols-2">
        {/* Inputs Sold */}
        <div className="col-span-1">
          <CreatableMultiSelectInput
            name="inputTypes"
            control={control}
            label="Type of Inputs Sold"
            options={STATIC_INPUTS}
            error={errors?.inputTypes?.message}
          />
        </div>

        {/* Major Brands */}
        <div className="col-span-1">
          <CreatableMultiSelectInput
            name="majorBrands"
            control={control}
            label="Major Brands Stocked"
            options={STATIC_BRANDS}
            error={
              majorBrands?.length === 0
                ? { message: "At least one brand is required." }
                : errors?.majorBrands?.message
            }
          />
        </div>

        <div className="col-span-1">
          <FormPhoneInput
            optional
            name="storageCapacityValue"
            label="Storage Capacity (optional)"
            placeholder="Storage Capacity"
            errors={errors?.storageCapacityValue?.message}
            type="pincode"
          />
        </div>
      </div>
    </section>
  );
}
