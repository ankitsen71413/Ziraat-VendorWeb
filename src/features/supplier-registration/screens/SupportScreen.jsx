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
  const { vendorProfileId, userId } = useAuth();

  const { data } = useVendorSupportQuery(userId);

  const { mutateAsync: save, isPending: isSaving } = useVendorSupportMutation();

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
    // setValue("deliveryRange", String(data.deliveryRange ?? ""));
    setValue("computerAvailable", data.computerAvailable ? "yes" : "no");
    setValue("vehicleAvailable", data.vehicleAvailable ? "yes" : "no");
  }, [data, setValue]);

  const onSubmit = async (values) => {
    const payload = {
      supplierProfileId: userId,
      ...values,
      fieldStaffAvailable: values.fieldStaffAvailable,
      fieldStaffCount: values.fieldStaffAvailable
        ? Number(values.fieldStaffCount)
        : null,
      // deliveryRange: Number(values.deliveryRange),
      deliveryRange: null,
    };

    try {
      if (data) {
        await update(payload);
        toast.success("Support info updated");
      } else {
        await save(payload);
        toast.success("Support info added");
      }

      navigate("/supplier-profile");
    } catch (err) {
      toast.error("Error saving data", err?.message || "Unknown error");
    }
  };

  return (
    <div className="min-h-screen  p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl  text-[var(--color-black)]">
            Support & Infrastructure
          </h1>
          <p className="text-[var(--color-black)] opacity-60 text-sm mt-1">
            Detail the support services and infrastructure available for your
            customers.
          </p>
        </div>

        <FormProvider {...form}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <SupportSection
              errors={errors}
              control={control}
              register={register}
            />

            {/* Actions - Right Aligned (End) */}
            <div className="flex justify-end w-full">
              <div className="w-full sm:w-auto">
                <FormActions
                  cancelLabel="Cancel"
                  onCancel={() => navigate(-1)}
                  submitLabel={
                    data ? "Update Support Info" : "Save Support Info"
                  }
                  onSubmit={handleSubmit(onSubmit)}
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
