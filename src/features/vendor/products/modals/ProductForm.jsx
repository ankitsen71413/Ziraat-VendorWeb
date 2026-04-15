import { FormProvider, useWatch } from "react-hook-form";
import { useEffect, useMemo } from "react";
import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";

import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import FormDateInput from "@/components/shared/custom-inputs/FormDateInput";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import { productSchema } from "../schema/product-form.schema";
import FormActions from "@/features/supplier-registration/vendorProfileCompletion/components/FormActions";

export default function ProductForm({
  initialData,
  onSubmit,
  mode = "add",
  onClose,
}) {
  const methods = useZodForm(productSchema);

  const {
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = methods;

  console.log(errors, "errors in product form");

  useEffect(() => {
    if (initialData) reset(initialData);
  }, [initialData, reset]);

  /* -------- Watch -------- */

  const salePrice = useWatch({ control, name: "salePrice" });
  const taxRate = useWatch({ control, name: "taxRate" });
  const creditHike = useWatch({ control, name: "creditHike" });
  const availableForCredit = useWatch({
    control,
    name: "availableForCredit",
  });
  const isActive = useWatch({ control, name: "isActive" });

  const netSalePrice = useMemo(() => {
    const sale = Number(salePrice) || 0;
    const tax = Number(taxRate) || 0;
    return (sale + (sale * tax) / 100).toFixed(2);
  }, [salePrice, taxRate]);

  const creditorPrice = useMemo(() => {
    const net = Number(netSalePrice) || 0;
    const hike = Number(creditHike) || 0;
    return (net + (net * hike) / 100).toFixed(2);
  }, [netSalePrice, creditHike]);

  return (
    <div className="h-[75vh] overflow-y-auto py-6 bg-white rounded-xl pr-2">
      <div className="space-y-6">
        <FormProvider {...methods}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormPhoneInput
              name="batchNo"
              label="Batch No."
              type="batchno"
              required
              errors={errors.batchNo?.message}
            />

            <FormDateInput
              control={control}
              name="manufacturingDate"
              label="Manufacturing Date"
              error={errors.manufacturingDate?.message}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormDateInput
              control={control}
              name="expiryDate"
              label="Expiry Date"
              error={errors.expiryDate?.message}
            />

            <FormPhoneInput
              name="mrp"
              label="M.R.P"
              type="price"
              required
              errors={errors.mrp?.message}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormPhoneInput
              name="salePrice"
              label="Sale Price"
              type="price"
              required
              errors={errors.salePrice?.message}
            />

            <SingleSelectInput
              name="taxRate"
              label="Tax Rate"
              options={[
                { label: "0%", value: 0 },
                { label: "5%", value: 5 },
                { label: "12%", value: 12 },
                { label: "18%", value: 18 },
                { label: "28%", value: 28 },
              ]}
              error={errors.taxRate}
            />
          </div>

          <div className="text-sm font-medium">
            Net Sale Price: ₹ {netSalePrice}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SingleSelectInput
              name="availableForCredit"
              label="Available for Credit Buyers"
              options={[
                { value: "yes", label: "Yes" },
                { value: "no", label: "No" },
              ]}
              error={errors.availableForCredit?.message}
            />

            {availableForCredit === "yes" && (
              <>
                <FormPhoneInput
                  name="creditHike"
                  label="Credit Sale Hike (%)"
                  type="percentage"
                  required
                  errors={errors.creditHike?.message}
                />
                <div>Creditor Price: ₹ {creditorPrice}</div>
              </>
            )}
          </div>

          {mode === "edit" && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormPhoneInput
                  name="assignedPrice"
                  label="Assigned Price"
                  type="number"
                  errors={errors.assignedPrice?.message}
                />

                <FormPhoneInput
                  name="stockQuantity"
                  label="Stock Quantity"
                  type="number"
                  errors={errors.stockQuantity?.message}
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setValue("isActive", !isActive)}
                >
                  {isActive ? "Active" : "Inactive"}
                </button>
              </div>
            </>
          )}

          <FormActions
            cancelLabel={"cancel"}
            submitLabel={mode === "edit" ? "Update Product" : "Save Product"}
            onCancel={onClose}
            disabled={isSubmitting}
            loading={isSubmitting}
            onSubmit={handleSubmit(onSubmit)}
          />
        </FormProvider>
      </div>
    </div>
  );
}
