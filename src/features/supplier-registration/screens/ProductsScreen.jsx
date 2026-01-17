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
  const { vendorProfileId } = useAuth();

  // Fetch existing vendor products
  const { data } = useVendorProductsQuery(vendorProfileId);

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
          supplierProfileId: vendorProfileId,
        });
        toast.success("Products Updated");
      } else {
        await save({
          ...payload,
          supplierProfileId: vendorProfileId,
        });
        toast.success("Products Added");
      }

      // router.replace(ROUTES.AUTH.VENDOR_PROFILE);
    } catch (error) {
      toast.error("Error saving products", error?.message || "Unknown error");
    }
  };

  return (
  

      <FormProvider {...form}>
        <ProductSection errors={errors} control={control} register={register}/>

        <FormActions
          cancelLabel="Cancel"
          submitLabel={data ? "Update" : "Add"}
          onSubmit={handleSubmit(onSubmit)}
          onCancel={() => navigate(-1)}
          disabled={isSaving || isUpdating}
          loading={isSaving || isUpdating}
        />
      </FormProvider>
  );
}
