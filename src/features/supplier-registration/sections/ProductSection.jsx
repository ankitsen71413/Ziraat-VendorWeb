// ProductSection.jsx
import MultiSelectInput from "@/components/shared/custom-inputs/MultiSelectInput";
import { useFieldArray, useWatch } from "react-hook-form";
import ContentWrapper from "@/components/shared/ContentWrapper";
import FormInput from "@/components/shared/custom-inputs/FormInput";
import { PlusCircle, PlusIcon } from "lucide-react";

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
    <section className="w-full rounded-2xl border border-[var(--color-gray)] bg-[var(--color-white)] shadow-sm p-6 sm:p-8">
      
      {/* Section Header */}
      <div className="mb-8 border-b border-[var(--color-gray)] pb-4">
        <h2 className="text-lg font-bold text-[var(--color-black)]">
          Inventory Details
        </h2>
        <p className="mt-1 text-sm text-[var(--color-black)] opacity-60">
          Select the types of inputs and brands you currently stock.
        </p>
      </div>

      {/* Main Form Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        
        {/* Inputs Sold */}
        <div className="col-span-1">
          <MultiSelectInput
            name="inputTypes"
            control={control}
            label="Type of Inputs Sold"
            options={STATIC_INPUTS}
            error={errors?.inputTypes?.message}
          />
        </div>

        {/* Major Brands */}
        <div className="col-span-1">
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
        </div>

        {/* Storage Capacity */}
        <div className="col-span-1">
          <FormInput
            register={register}
            optional
            name="storageCapacityValue"
            label="Storage Capacity (MT / Litres)"
            errors={errors?.storageCapacityValue?.message}
          />
        </div>
      </div>

      {/* Divider */}
      <div className="my-8 border-t border-[var(--color-gray)] border-dashed opacity-50" />

      {/* Custom Inputs Section */}
      <div className="mb-6">
        <h3 className="text-base font-bold text-[var(--color-black)]">
          Additional Stock (Optional)
        </h3>
        <p className="mt-1 text-sm text-[var(--color-black)] opacity-60">
          Manually add specific products if they aren't covered above.
        </p>
      </div>

      {/* Dynamic Custom Inputs */}
      <div className="space-y-4">
        {fields.map((item, index) => (
          <div
            key={item.id}
            className="group relative flex flex-col gap-4 rounded-xl border border-[var(--color-gray)] bg-[var(--color-black-hover)] bg-opacity-30 p-4 sm:flex-row sm:items-start transition-all hover:border-[var(--color-black)] hover:bg-white"
          >
            {/* Product Name */}
            <div className="flex-1">
              <FormInput
                register={register}
                name={`customInputs[${index}].productName`}
                label="Product Name"
                placeholder="e.g. Urea 46%"
                errors={errors.customInputs?.[index]?.productName?.message}
              />
            </div>

            {/* Stock Quantity */}
            <div className="w-full sm:w-40">
              <FormInput
                register={register}
                name={`customInputs[${index}].stockQuantity`}
                label="Stock Qty"
                type="number"
                placeholder="0"
                errors={errors.customInputs?.[index]?.stockQuantity?.message}
              />
            </div>

            {/* Remove Button */}
            <button
              type="button"
              onClick={() => remove(index)}
              className="mt-1 sm:mt-1 p-2.5 rounded-lg text-[var(--color-error)] opacity-60 hover:opacity-100 hover:bg-red-50 transition-all self-end sm:self-auto"
              title="Remove Item"
            >
              <Trash2 size={18} />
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
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--color-white)] transition-all hover:bg-[var(--color-primary-hover)] active:scale-95 shadow-sm"
      >
        <PlusIcon size={16} />
        Add New Product
      </button>
    </section>
  );
}
