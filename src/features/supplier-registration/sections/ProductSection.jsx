// ProductSection.jsx
import MultiSelectInput from "@/components/shared/custom-inputs/MultiSelectInput";
import { useFieldArray, useWatch } from "react-hook-form";
import ContentWrapper from "@/components/shared/ContentWrapper";
import FormInput from "@/components/shared/custom-inputs/FormInput";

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

  const STATIC_BRANDS = ["Bayer", "UPL", "FIL", "BASF"].map((x) => ({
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
        <ContentWrapper topSpacing>
    
    <section className="w-full rounded-xl border border-gray-200 bg-white p-4 sm:p-6 lg:p-8">
      {/* Section Header */}
      <div className="mb-6">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
          Products & Inventory
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Details about the agricultural inputs and brands you deal with
        </p>
      </div>

      {/* Main Form Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Inputs Sold */}
        <MultiSelectInput
          name="inputTypes"
          control={control}
          label="Type of Inputs Sold"
          options={STATIC_INPUTS}
          error={errors?.inputTypes?.message}
        />

        {/* Major Brands */}
        <MultiSelectInput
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

        {/* Storage Capacity */}
        <FormInput
          register={register}
          optional
          name="storageCapacityValue"
          label="Storage Capacity (MT / Litres)"
          errors={errors?.storageCapacityValue?.message}
        />
      </div>

      {/* Divider */}
      <div className="my-8 border-t border-gray-200" />

      {/* Custom Inputs Section */}
      <div className="mb-4">
        <h3 className="text-base font-semibold text-gray-800">
          Other Inputs (Optional)
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Add any additional products with available stock
        </p>
      </div>

      {/* Dynamic Custom Inputs */}
      <div className="space-y-4">
        {fields.map((item, index) => (
          <div
            key={item.id}
            className="flex flex-col gap-3 rounded-lg border border-gray-200 p-4 sm:flex-row sm:items-end"
          >
            {/* Product Name */}
            <div className="flex-1">
              <FormInput
                register={register}
                name={`customInputs[${index}].productName`}
                label="Input Name"
                errors={errors.customInputs?.[index]?.productName?.message}
              />
            </div>

            {/* Stock Quantity */}
            <div className="w-full sm:w-32">
              <FormInput
                register={register}
                name={`customInputs[${index}].stockQuantity`}
                label="Stock"
                type="number"
                errors={errors.customInputs?.[index]?.stockQuantity?.message}
              />
            </div>

            {/* Remove Button */}
            <button
              type="button"
              onClick={() => remove(index)}
              className="inline-flex h-10 items-center justify-center rounded-md bg-red-500 px-4 text-sm font-semibold text-white transition hover:bg-red-600"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* Add Button */}
      <button
        type="button"
        onClick={() =>
          append({ productName: "", stockQuantity: "", unit: null })
        }
        className="mt-6 inline-flex items-center gap-2 rounded-md bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
      >
        + Add Input
      </button>
    </section>
    </ContentWrapper>
  );
}
