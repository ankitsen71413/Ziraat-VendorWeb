import { useEffect } from "react";
import { FormProvider } from "react-hook-form";
import { toast } from "react-toastify";

import BankAccountSection from "../sections/BankAccountSection";
import FormActions from "../vendorProfileCompletion/components/FormActions";
import { useZodForm } from "../hooks/useZodForm";
import { bankAccountSchema } from "../schemas/bankAccount.schema";
import { useAuth } from "@/providers/AuthContext";
import { Navigate } from "react-router-dom";
import {
  useSaveBankDetailsMutation,
  useUpdateBankDetailsMutation,
  useVendorFinancialQuery,
} from "../hooks/vendorQueryHooks";

export default function BankAccountScreen({ onClose, onSave, initialData }) {
  const { mutateAsync: save, isPending: isSaving } =
    useSaveBankDetailsMutation();

  const { mutateAsync: updateBankAccout, isPending } =
    useUpdateBankDetailsMutation();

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

  // Prefill form if editing
  useEffect(() => {
    if (initialData) {
      setValue("accountHolderName", initialData.accountHolderName);
      setValue("accountNumber", initialData.accountNumber);
      setValue("confirmAccountNumber", initialData.accountNumber);
      setValue("ifscCode", initialData.ifscCode); // Ensure backend key maps to form key
      setValue("bankName", initialData.bankName);
      setValue("branchName", initialData.branchName);
      setValue("isActive", initialData.isActive ?? true);
    }
  }, [initialData, setValue]);

  const { userId } = useAuth();

  const { data } = useVendorFinancialQuery(userId);

  console.log(data, "data in account screen");

  const existingBanks = data?.bankDetails || [];

  const onSubmit = async (values) => {
    try {
      const existingBanks = data?.bankDetails || [];

      const isDuplicate = existingBanks.some((bank) => {
        // If updating, skip the same record
        if (initialData && bank.id === initialData.id) {
          return false;
        }

        return bank.accountNumber === values.accountNumber;
      });

      if (isDuplicate) {
        toast.error("This bank account number already exists");
        return;
      }

      // ✅ payload construction
      const apiBody = {
        accountHolder: values.accountHolderName,
        accountNumber: values.accountNumber,
        ifsc: values.ifscCode,
        bankName: values.bankName,
        branchName: values.branchName,
        IsActive: values.isActive ?? true,
      };

      if (initialData && data?.id) {
        await updateBankAccout({
          id: data.id,
          bankDetailsId: initialData.id,
          payload: apiBody,
        });

        toast.success("Bank Account Updated");
      } else if (data?.id) {
        await save({
          id: data.id,
          payload: apiBody,
        });

        toast.success("Bank Account Added");
      }

      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Operation failed");
    }
  };

  return (
    <div className="w-full">
      <FormProvider {...form}>
        <BankAccountSection control={control} errors={errors} />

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
