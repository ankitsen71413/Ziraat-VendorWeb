// SupportScreen.jsx
import { useEffect } from "react";
import { FormProvider } from "react-hook-form";

import {
  useVendorSupportMutation,
  useVendorSupportQuery,
  useVendorSupportUpdateMutation,
} from "../hooks/vendorQueryHooks";


import SupportSection from "../sections/SupportSection";
import { useZodForm } from "../hooks/useZodForm";
import { useAuth } from "@/providers/AuthContext";
import { supportServicesSchema } from "../schemas/support.schema";
import { toast } from "react-toastify";
import FormActions from "../vendorProfileCompletion/components/FormActions";
import { useNavigate } from "react-router-dom";

export default function SupportScreen() {
  const { vendorProfileId } = useAuth();

  const { data } = useVendorSupportQuery(vendorProfileId);

  const { mutateAsync: save, isPending: isSaving } =
    useVendorSupportMutation();
  const { mutateAsync: update, isPending: isUpdating } =
    useVendorSupportUpdateMutation();

  const form = useZodForm(supportServicesSchema);
  const navigate = useNavigate();
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
    control,
  } = form;

  useEffect(() => {
    if (!data) return;

    setValue("advisorySupport", data.advisorySupport ? "yes" : "no");
    setValue("fieldStaffAvailable", data.fieldStaffAvailable ? "yes" : "no");
    setValue("fieldStaffCount", data.fieldStaffCount?.toString() ?? "");
    setValue("afterSalesService", data.afterSalesService ?? "");
    setValue("deliveryRange", String(data.deliveryRange ?? ""));
    setValue("computerAvailable", data.computerAvailable ? "yes" : "no");
    setValue("vehicleAvailable", data.vehicleAvailable ? "yes" : "no");
  }, [data, setValue]);

  const onSubmit = async (values) => {
    const payload = {
      supplierProfileId: vendorProfileId,
      ...values,
      fieldStaffAvailable: values.fieldStaffAvailable,
      fieldStaffCount: values.fieldStaffAvailable
        ? Number(values.fieldStaffCount)
        : null,
      deliveryRange: Number(values.deliveryRange),
    };

    try {
      if (data) {
        await update(payload);
        toast.success("Support info updated");
      } else {
        await save(payload);
        toast.success("Support info added");
      }

      // router.replace(ROUTES.AUTH.VENDOR_PROFILE);
    } catch (err) {
      toast.error(
        "Error saving data",
        err?.message || "Unknown error"
      );
    }
  };

  return (
    

      <FormProvider {...form}>
        <SupportSection errors={errors} control={control} register={register}/>

        <FormActions
          cancelLabel="Cancel"
          onCancel={() => navigate(-1)}
          submitLabel={data ? "Update" : "Add"}
          onSubmit={handleSubmit(onSubmit)}
          disabled={isSaving || isUpdating}
          loading={isSaving || isUpdating}
        />
      </FormProvider>
  );
}
