import { useEffect } from "react";
import { FormProvider } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Wallet } from "lucide-react";

import FormActions from "../vendorProfileCompletion/components/FormActions";
import FinancialPaymentSection from "../sections/FinancialSection";

import {
  useVendorFinancialMutation,
  useVendorFinancialQuery,
  useVendorFinancialUpdateMutation,
} from "../hooks/vendorQueryHooks";
import { useAuth } from "@/providers/AuthContext";
import { useZodForm } from "../hooks/useZodForm";
import { financialPaymentSchema } from "../schemas/finance.schema";

export default function FinancialScreen() {
  const { userId } = useAuth();
  const navigate = useNavigate();

  const { data } = useVendorFinancialQuery(userId);

  console.log(data.id,"dataID");
  

  const { mutateAsync: save, isPending: isSaving } = useVendorFinancialMutation();
  const { mutateAsync: update, isPending: isUpdating } = useVendorFinancialUpdateMutation();

  const form = useZodForm(financialPaymentSchema);
  const {
    setValue,
    handleSubmit,
    formState: { errors },
    control,
  } = form;

  useEffect(() => {
    if (!data) return;

    // Convert Booleans to "yes"/"no" for Select Inputs
    setValue("upiAvailable", data.upiAvailable ? "yes" : "no");
    setValue("creditFacility", data.creditFacility ? "yes" : "no");
    
    // Direct Boolean for Toggle
    setValue("sellingViaZiraat", data.sellingViaZiraat? "yes" : "no");
  }, [data, setValue]);

  const onSubmit = async (values) => {
    console.log("Submitting Financial Settings...");

    console.log(values,"fghjk");
    

    try {
      const payload = {
        id:data?.id,
        supplierProfileId: userId,
        upiAvailable: values.upiAvailable === "yes",
        creditFacility: values.creditFacility === "yes",
        sellingViaZiraat: values.sellingViaZiraat === "yes"? true : false,
      
      };

      console.log("Payload:", payload);

      if (data?.id) {
        await update(payload);
        toast.success("Financial Settings Updated");
      } else {
        await save(payload);
        toast.success("Financial Settings Saved");
      }

      navigate(-1); // Go back to profile
    } catch (error) {
      console.error("Error saving financial info:", error);
      toast.error(error?.message || "Something went wrong.");
    }
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Page Header */}
        <div className="mb-2">
          <h1 className="text-2xl font-bold text-[var(--color-black)]">
            Financial Details
          </h1>
          <p className="text-[var(--color-black)] opacity-60 text-sm mt-1">
            Manage your payment preferences and credit facilities.
          </p>
        </div>

        <FormProvider {...form}>
          {/* Section Inputs */}
          <FinancialPaymentSection
            errors={errors}
            control={control}
          />

          {/* Actions - Right Aligned for standard web forms, or maintain your design */}
          <div className="flex justify-end pt-4">
            <div className="w-full sm:w-auto">
              <FormActions
                cancelLabel="Cancel"
                submitLabel={data ? "Update Details" : "Save Details"}
                onCancel={() => navigate(-1)}
                onSubmit={handleSubmit(onSubmit)}
                disabled={isSaving || isUpdating}
                loading={isSaving || isUpdating}
              />
            </div>
          </div>
        </FormProvider>
      </div>
    </div>
  );
}