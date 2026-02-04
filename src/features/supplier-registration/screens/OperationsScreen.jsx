// OperationsScreen.jsx
import { useEffect } from "react";
import { FormProvider } from "react-hook-form";

import {
  useVendorOperationsMutation,
  useVendorOperationsQuery,
  useVendorOperationsUpdateMutation,
} from "../hooks/vendorQueryHooks";

// import FormActions from "@/src/components/shared/FormActions";
// import { ROUTES } from "@/src/constants/routes";

import OperationalSection from "../sections/OperationalSection";
import { useZodForm } from "../hooks/useZodForm";
import { useAuth } from "@/providers/AuthContext";
import { operationalDetailsSchema } from "../schemas/operations.schema";
import { toast } from "react-toastify";
import FormActions from "../vendorProfileCompletion/components/FormActions";
import { useNavigate } from "react-router-dom";

export default function OperationsScreen() {
      const navigate = useNavigate();

  const { userId } = useAuth();

  const { data } = useVendorOperationsQuery(userId);

  console.log(data, "data in operational screen");
  

  const { mutateAsync: save, isPending: isSaving } =
    useVendorOperationsMutation();
  const { mutateAsync: update, isPending: isUpdating } =
    useVendorOperationsUpdateMutation();

  const form = useZodForm(operationalDetailsSchema);
  const {
    setValue,
    handleSubmit,
    formState: { errors },
    control,
  } = form;

  // Prefill form when backend data arrives
  useEffect(() => {
    if (!data) return;

    setValue("yearsInBusiness", String(data.yearsInBusiness));
    setValue(
      "deliveryServiceAvailable",
      data.deliveryServiceAvailable ? "yes" : "no"
    );
    setValue("avgMonthlySalesVolume", String(data.avgMonthlySalesVolume));


    // Prefill as string arrays
    setValue("companyTieups", data.companyTieups?.map((x) => x.name) ?? []);
    setValue("serviceArea", data.serviceAreas?.map((x) => x.placeName) ?? []);
  }, [data, setValue]);

  const onSubmit = async (val) => {
    const payload = {
      supplierProfileId: userId,
      yearsInBusiness: +val.yearsInBusiness,
      deliveryServiceAvailable: val.deliveryServiceAvailable === "yes",
      serviceArea: val.deliveryServiceAvailable ? val.serviceArea : [],
      avgMonthlySalesVolume: +val.avgMonthlySalesVolume,
      companyTieups: val.companyTieups ?? [],
    };

    try {
      if (data) {
        await update(payload);
        toast.success("Changes updated");
      } else {
        await save(payload);
        toast.success("Changes saved");
      }

      navigate("/supplier-profile"); 
    } catch (error) {
      toast.error(
        "Error saving operations",
        error?.message || "Unknown error"
      );
    }
  };

return (
    <div className="min-h-screen bg-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-black)]">
            Operations Details
          </h1>
          <p className="text-[var(--color-black)] text-sm mt-1">
            Manage your business experience, logistics, and market reach.
          </p>
        </div>

        <FormProvider {...form}>
          {/* <form onSubmit={handleSubmit(onSubmit)} className="space-y-8"> */}
            
            <OperationalSection control={control} errors={errors} />

            {/* Actions - Right Aligned (End) */}
            <div className="flex justify-end w-full">
              <div className="w-full sm:w-auto">
                <FormActions
                  cancelLabel="Cancel"
                  onCancel={() => navigate(-1)}
                  submitLabel={data ? "Update Operations" : "Save Details"}
                  onSubmit={handleSubmit(onSubmit)}
                  disabled={isSaving || isUpdating}
                  loading={isSaving || isUpdating}
                />
              </div>
            </div>

          {/* </form> */}
        </FormProvider>
      </div>
    </div>
  );
}
