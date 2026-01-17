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

  const { data } = useVendorFinancialQuery(vendorProfileId);

  const { mutateAsync: save, isPending: isSaving } =
    useVendorFinancialMutation();
  const { mutateAsync: update, isPending: isUpdating } =
    useVendorFinancialUpdateMutation();

  const form = useZodForm(financialPaymentSchema);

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
    try {
      const payload = {
        supplierProfileId: vendorProfileId,
        upiAvailable: values.upiAvailable,
        creditFacility: values.creditFacility,
        sellingViaZiraat: values.sellingViaZiraat,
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
      toast.error(
        error?.message || "Something went wrong. Please try again."
      );
    }
  };

  return (
   

      <FormProvider {...form}>
        <FinancialPaymentSection
 errors={errors}
          control={control}
          register={register}
        />

        <FormActions
          cancelLabel="Cancel"
          submitLabel={data ? "Update" : "Add"}
          onCancel={() => navigate(-1)}
          onSubmit={handleSubmit(onSubmit)}
          disabled={isSaving || isUpdating}
          loading={isSaving || isUpdating}
        />
      </FormProvider>
  );
}
