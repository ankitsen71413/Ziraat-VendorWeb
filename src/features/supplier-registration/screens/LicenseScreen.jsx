// LicenseScreen.jsx
import { useEffect } from "react";
import { FormProvider } from "react-hook-form";


// import { useFileUploadMutation } from "@/src/hooks/useFileUpload";

import {
  useVendorLicenseMutation,
  useVendorLicenseQuery,
  useVendorLicenseUpdateMutation,
} from "../hooks/vendorQueryHooks";


import LicenseSection from "../sections/LicenseSection";
import { useAuth } from "@/providers/AuthContext";
import { useZodForm } from "../hooks/useZodForm";
import { toast } from "react-toastify";
import FormActions from "../vendorProfileCompletion/components/FormActions";
import { useNavigate } from "react-router-dom";
import { licensingComplianceSchema } from "../schemas/licensing.schema";

export default function LicenseScreen() {
  const { vendorProfileId } = useAuth();

  const { data } = useVendorLicenseQuery(vendorProfileId);
  const { mutateAsync: save, isPending: isSaving } =
    useVendorLicenseMutation();
  const { mutateAsync: update, isPending: isUpdating } =
    useVendorLicenseUpdateMutation();

  // const { mutateAsync: uploadFileAsync } = useFileUploadMutation();

  const form = useZodForm(licensingComplianceSchema);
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

    Object.entries(data).forEach(([key, value]) => {
      if (value === null || value === undefined) return;

      if (key === "licenseCopyUrl" && typeof value === "string") {
        setValue("licenseCopyUrl", {
          uri: value,
          name: value.split("/").pop() || "License File",
          type: "application/octet-stream",
          isRemote: true,
        });
        return;
      }

      setValue(key, value);
    });
  }, [data, setValue]);

  const onSubmit = async (values) => {
    try {
      let licenseCopyUrl;

      if (values.licenseCopyUrl) {
        const uploadRes = await uploadFileAsync({
          file: values.licenseCopyUrl,
          ownerType: "vendor",
          ownerId: vendorProfileId,
          purpose: "license",
        });

        licenseCopyUrl = uploadRes.url;
      }

      if (data) {
        const payload = {
          licensingId: data?.id,
          supplierProfileId: vendorProfileId,
          ...values,
          licenseCopyUrl,
        };
        await update(payload);
        toast.success("License Updated");
      } else {
        const payload = {
          supplierProfileId: vendorProfileId,
          ...values,
          licenseCopyUrl,
        };
        await save(payload);
        toast.success("License Saved!");
      }

      // router.replace(ROUTES.AUTH.VENDOR_PROFILE);
    } catch (err) {
      console.error(err);
      toast.error("Error saving license");
    }
  };

  return (
    <div>
    
      <FormProvider {...form}>
        <LicenseSection errors={errors} control={control} register={register} />

        <FormActions
          cancelLabel="Cancel"
          submitLabel={data ? "Update" : "Add"}
          onSubmit={handleSubmit(onSubmit)}
          disabled={isSaving || isUpdating}
          loading={isSaving || isUpdating}
          onCancel={() => navigate(-1)}
        />
      </FormProvider>
      </div>
  );
}
