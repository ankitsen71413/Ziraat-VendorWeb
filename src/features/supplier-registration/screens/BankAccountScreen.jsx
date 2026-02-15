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
import ContentWrapper from "@/components/shared/ContentWrapper";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";

export default function BankAccountScreen({ onClose, onSave, initialData }) {
  const { userId } = useAuth();

  // ✅ QUERY MUST COME FIRST
  const { data } = useVendorFinancialQuery(userId);

  const existingBanks = data?.bankDetails || [];
  const isFirstAccount = existingBanks.length === 0;

  const { mutateAsync: save } = useSaveBankDetailsMutation();
  const { mutateAsync: updateBankAccout } = useUpdateBankDetailsMutation();

  const form = useZodForm(bankAccountSchema, {
    accountHolderName: "",
    accountNumber: "",
    ifscCode: "",
    bankName: "",
    branchName: "",
    isActive: false,
  });

  const {
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    control,
  } = form;

  // ✅ Prefill form (EDIT MODE)
  useEffect(() => {
    if (!initialData) return;

    setValue("accountHolderName", initialData.accountHolderName);
    setValue("accountNumber", initialData.accountNumber);
    setValue("confirmAccountNumber", initialData.accountNumber);
    setValue("ifscCode", initialData.ifscCode);
    setValue("bankName", initialData.bankName);
    setValue("branchName", initialData.branchName);

    // 🔐 If only one account exists, it MUST be active
    if (existingBanks.length === 1) {
      setValue("isActive", true);
    } else {
      setValue("isActive", initialData.isActive ?? false);
    }
  }, [initialData, existingBanks.length, setValue]);

  // ✅ SUBMIT HANDLER
  const onSubmit = async (values) => {
    try {
      const isDuplicate = existingBanks.some((bank) => {
        if (initialData && bank.id === initialData.id) return false;
        return bank.accountNumber === values.accountNumber;
      });

      if (isDuplicate) {
        toast.error("This bank account number already exists");
        return;
      }

      let isActive;

      if (isFirstAccount) {
        isActive = true; // first account always active
      } else if (initialData) {
        isActive = values.isActive ?? false; // edit mode
      } else {
        isActive = false; // new additional accounts
      }

      const apiBody = {
        accountHolder: values.accountHolderName,
        accountNumber: values.accountNumber,
        ifsc: values.ifscCode,
        bankName: values.bankName,
        branchName: values.branchName,
        IsActive: isActive,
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
    <FormProvider {...form}>
      {/* <VendorDashboardHeader /> */}
      <BankAccountSection
        control={control}
        errors={errors}
        data={initialData}
      />

      <div className="flex justify-end pt-5">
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
  );
}
