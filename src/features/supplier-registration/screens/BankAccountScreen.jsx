import { useEffect } from "react";
import { FormProvider } from "react-hook-form";
import { toast } from "react-toastify";

import BankAccountSection from "../sections/BankAccountSection";
import FormActions from "../vendorProfileCompletion/components/FormActions";
import { useZodForm } from "../hooks/useZodForm";
import { bankAccountSchema } from "../schemas/bankAccount.schema";
import {  useSaveBankDetailsMutation, useVendorFinancialQuery } from "../hooks/vendorQueryHooks";
import { useAuth } from "@/providers/AuthContext";
import { Navigate } from "react-router-dom";

export default function BankAccountScreen({ onClose, onSave, initialData }) {
  


 const { mutateAsync: save, isPending: isSaving } =
    useSaveBankDetailsMutation();

// const { mutateAsync: update, isPending } =
//     updateBankDetailsMutation();
    
  
  const form = useZodForm(bankAccountSchema, {
    accountHolderName: "",
    accountNumber: "",
    ifscCode: "",
    bankName: "",
    branchName: "",
    isActive: true,
  });
  
  const {
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    control,
  } = form;

  // Debugging: Check if errors appear now
  // console.log("Form Errors:", errors);

  // Prefill form if editing
  useEffect(() => {
    if (initialData) {
      setValue("accountHolderName", initialData.accountHolderName);
      setValue("accountNumber", initialData.accountNumber);
      setValue("ifscCode", initialData.ifscCode);
      setValue("bankName", initialData.bankName);
      setValue("branchName", initialData.branchName);
      setValue("isActive", initialData.isActive ?? true);
    }
  }, [initialData, setValue]);

    const {  userId } = useAuth();
  

  const { data } = useVendorFinancialQuery(userId);

  console.log(data, "data in account screen");
  


 const onSubmit = async (values) => {
  try {
    // 1. ✅ Map Zod Form keys to Backend Schema keys
    const apiBody = {
      accountHolder: values.accountHolderName, // Backend: accountHolder, Form: accountHolderName
      accountNumber: values.accountNumber,
      ifsc: values.ifscCode,                   // Backend: ifsc, Form: ifscCode
      bankName: values.bankName,
      branchName: values.branchName,
      isActive: values.isActive ?? true,       // Backend: IsActive (check casing in backend)
    };

    console.log("Sending to API:", apiBody);

    if (data?.id) {
      // 2. ✅ Pass 'id' and 'payload' separately
      await save({ 
        id: data.id, 
        payload: apiBody 
      });
      
      toast.success("Bank Account Saved");
      navigate("/supplier-profile"); // ✅ Use navigate() function
    } else {
      toast.error("Financial Profile ID missing");
    }

  } catch (error) {
    console.error("Error saving financial info:", error);
    toast.error(error?.response?.data?.message || "Something went wrong.");
  }
};

  return (
    <div className="w-full">
      <FormProvider {...form}>
          
          <BankAccountSection 
            control={control} 
            errors={errors} 
          />

          <div className="flex justify-end w-full pt-4 border-t border-[var(--color-gray)] mt-6">
            <div className="w-full sm:w-auto">
              <FormActions
                cancelLabel="Cancel"
                submitLabel={initialData ? "Update Account" : "Add Account"}
                onSubmit={handleSubmit(onSubmit)}
                onCancel={onClose}
                disabled={isSubmitting}
                loading={isSubmitting}
              />
            </div>
          </div>

      </FormProvider>
    </div>
  );
}