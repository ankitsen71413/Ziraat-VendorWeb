// ProductsScreen.jsx
import { useEffect } from "react";
import { FormProvider } from "react-hook-form";

import {
  useVendorProductsMutation,
  useVendorProductsQuery,
  useVendorProductsUpdateMutation,
} from "../hooks/vendorQueryHooks";


import ProductSection from "../sections/ProductSection";
import { toast } from "react-toastify";
import { useAuth } from "@/providers/AuthContext";
import { productPortfolioSchema } from "../schemas/products.schema";
import { useZodForm } from "../hooks/useZodForm";
import FormActions from "../vendorProfileCompletion/components/FormActions";
import { useNavigate } from "react-router-dom";

export default function ProductsScreen() {
  const { userId } = useAuth();

  // Fetch existing vendor products
  const { data } = useVendorProductsQuery(userId);

  const { mutateAsync: save, isPending: isSaving } =
    useVendorProductsMutation();
  const { mutateAsync: update, isPending: isUpdating } =
    useVendorProductsUpdateMutation();

  // Initialize form
  const form = useZodForm(productPortfolioSchema);
  const navigate = useNavigate();
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
    control,
  } = form;

  // Prefill form when backend data arrives
  useEffect(() => {
    if (!data) return;

    setValue("storageCapacityValue", data.storageCapacityValue);

    setValue("inputTypes", data.inputTypes?.map((i) => i.inputType) ?? []);
    setValue("majorBrands", data.majorBrands?.map((b) => b.brandName) ?? []);

    setValue(
      "customInputs",
      data.customInputs?.map((c) => ({
        productName: c.productName,
        stockQuantity: c.stockQuantity || "",
        unit: c.unit || null,
      })) ?? []
    );
  }, [data, setValue]);

  // Submit handler
  const onSubmit = async (values) => {
    const payload = {
      storageCapacity: `${values.storageCapacityValue}`,
      inputTypes: values.inputTypes,
      majorBrands: values.majorBrands,
      customInputs: values.customInputs.map((c) => ({
        id: c.id || 0,
        productName: c.productName,
        stockQuantity: c.stockQuantity,
      })),
    };

    try {
      if (data) {
        await update({
          ...payload,
          id: data.id,
          supplierProfileId: userId,
        });
        toast.success("Products Updated");
      } else {
        await save({
          ...payload,
          supplierProfileId: userId,
        });
        toast.success("Products Added");
      }

      navigate("/supplier-profile"); 
    } catch (error) {
      toast.error("Error saving products", error?.message || "Unknown error");
    }
  };

 return (
    <div className="min-h-screen bg-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-black)]">
            Products & Inventory
          </h1>
          <p className="text-[var(--color-black)] opacity-60 text-sm mt-1">
            Manage your agricultural inputs, brands, and stock details.
          </p>
        </div>

        <FormProvider {...form}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            
            <ProductSection 
              errors={errors} 
              control={control} 
              register={register} 
            />

            {/* Actions - Right Aligned (End) */}
            <div className="flex justify-end w-full">
              <div className="w-full sm:w-auto">
                <FormActions
                  cancelLabel="Cancel"
                  submitLabel={data ? "Update Inventory" : "Save Inventory"}
                  onSubmit={handleSubmit(onSubmit)}
                  onCancel={() => navigate(-1)}
                  disabled={isSaving || isUpdating}
                  loading={isSaving || isUpdating}
                />
              </div>
            </div>

          </form>
        </FormProvider>
      </div>
    </div>
  );
}
