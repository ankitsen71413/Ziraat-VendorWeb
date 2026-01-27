// FinancialScreen.jsx
import { useEffect } from "react";
import { FormProvider } from "react-hook-form";
// import { router } from "expo-router";

// import FormActions from "@/src/components/shared/FormActions";

import {
  useVendorFinancialMutation,
  useVendorFinancialQuery,
  useVendorFinancialUpdateMutation,
} from "../hooks/vendorQueryHooks";

import FinancialPaymentSection from "../sections/FinancialSection";
import { useAuth } from "@/providers/AuthContext";
import { useZodForm } from "../hooks/useZodForm";
import { financialPaymentSchema } from "../schemas/finance.schema";
import { toast } from "react-toastify";
import FormActions from "../vendorProfileCompletion/components/FormActions";
import { useNavigate } from "react-router-dom";

export default function FinancialScreen() {
  const { vendorProfileId, userId } = useAuth();

  

  const { data } = useVendorFinancialQuery(userId);


// console.log(data.bankDetails[0].accountHolderName,"data in finicial screen");


  const { mutateAsync: save, isPending: isSaving } =
    useVendorFinancialMutation();
    
  const { mutateAsync: update, isPending: isUpdating } =
    useVendorFinancialUpdateMutation();

  const form = useZodForm(financialPaymentSchema);

  const navigate = useNavigate();
  const {
    setValue,
    handleSubmit,
    formState: { errors },
    control,
  } = form;

  console.log(errors,"erros in finance screen");
  

  useEffect(() => {
    if (!data) return;

    setValue("upiAvailable", data.upiAvailable ? "yes" : "no");
    setValue("creditFacility", data.creditFacility ? "yes" : "no");

    if (data.bankDetails) {
      setValue("bankDetails", {
        accountHolder: data.bankDetails.accountHolderName || "",
        accountNumber: data.bankDetails.accountNumber || "",
        ifsc: data.bankDetails.ifscCode || "",
        bankName: data.bankDetails.bankName || "",
        branchName: data.bankDetails.branchName || "",
      });
    }

    setValue("sellingViaZiraat", data.sellingViaZiraat || false);
  }, [data, setValue]);

  const onSubmit = async (values) => {
    console.log("clciked ");
    
    try {
     const payload = {
  supplierProfileId: userId,
  upiAvailable: values.upiAvailable === "yes",
  creditFacility: values.creditFacility === "yes",
  sellingViaZiraat: values.sellingViaZiraat?values.sellingViaZiraat:false,
  bankDetails: values.sellingViaZiraat ? values.bankDetails : null,
};

      if (data) {
        await update(payload);
        toast.success("Financial Info Updated");
      } else {
        
        await save(payload);
        toast.success("Financial Info Added");
      }

      // router.replace(ROUTES.AUTH.VENDOR_PROFILE);
    } catch (error) {
      console.error("Error saving financial info:", error);
      toast.error(error?.message || "Something went wrong. Please try again.");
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
            
            <FinancialPaymentSection
              errors={errors}
              control={control}
            />

            {/* Actions - Left Aligned */}
            <div className="flex justify-end">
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
