import { useEffect } from "react";
import { FormProvider } from "react-hook-form";
import { toast } from "react-toastify";

import BankAccountSection from "../sections/BankAccountSection";
import FormActions from "../vendorProfileCompletion/components/FormActions";
import { useZodForm } from "../hooks/useZodForm";
import { bankAccountSchema } from "../schemas/bankAccount.schema";

export default function BankAccountScreen({ onClose, onSave, initialData }) {
  
  // ✅ FIX: Flattened default values to match the Schema & UI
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

  const onSubmit = async (data) => {
    try {
      await onSave(data); 
      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Failed to save bank account");
    }
  };

  return (
    <div className="w-full">
      <FormProvider {...form}>
        <form onSubmit={handleSubmit(onSubmit)}>
          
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

        </form>
      </FormProvider>
    </div>
  );
}