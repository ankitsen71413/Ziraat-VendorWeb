import { useEffect } from "react";
import { FormProvider } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import {
  useVendorLicenseMutation,
  useVendorLicenseQuery,
  useVendorLicenseUpdateMutation,
} from "../hooks/vendorQueryHooks";

import LicenseSection from "../sections/LicenseSection";
import { useAuth } from "@/providers/AuthContext";
import { useZodForm } from "../hooks/useZodForm";
import FormActions from "../vendorProfileCompletion/components/FormActions";
import {
  useFileDeleteMutation,
  useFileUploadMutation,
} from "../hooks/useFileUpload";
import { licensingComplianceSchema } from "../schemas/licensing.schema";

export default function LicenseScreen() {
  const navigate = useNavigate();
  const { userId, vendorProfileId } = useAuth();

  const { data } = useVendorLicenseQuery(userId);

  console.log(data, "license data");

  const { mutateAsync: save, isPending: isSaving } = useVendorLicenseMutation();

  const { mutateAsync: update, isPending: isUpdating } =
    useVendorLicenseUpdateMutation();

  const { mutateAsync: uploadFileAsync } = useFileUploadMutation();

  const { mutateAsync: deleteFileAsync } = useFileDeleteMutation();

  const form = useZodForm(licensingComplianceSchema);
  const {
    setValue,
    handleSubmit,
    formState: { errors },
  } = form;

  // Initialize form with existing data
  useEffect(() => {
    if (data) {
      Object.entries(data).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          // ✅ HANDLE DATE FIELDS
          if (key === "licenseStartDate" || key === "licenseExpiryDate") {
            const formattedDate = value
              ? new Date(value).toISOString().split("T")[0]
              : "";

            setValue(key, formattedDate);
            return;
          }

          // ✅ FILE FIELD
          if (key === "licenseCopyUrl" && typeof value === "string") {
            setValue("licenseCopyUrl", {
              uri: value,
              isRemote: true,
            });
            return;
          }

          // ✅ DEFAULT
          setValue(key, value);
        }
      });
    }
  }, [data, setValue]);

  // useEffect(() => {
  //   if (data) {
  //     Object.entries(data).forEach(([key, value]) => {
  //       if (value !== null && value !== undefined) {
  //         // If the key is the license URL, mark it as remote so we don't re-upload
  //         if (key === "licenseCopyUrl" && typeof value === "string") {
  //           setValue("licenseCopyUrl", {
  //             uri: value,
  //             isRemote: true,
  //           });
  //         } else {
  //           setValue(key, value);
  //         }
  //       }
  //     });
  //   }
  // }, [data, setValue]);

  const onSubmit = async (values) => {
    let uploadedFileUrl = null;

    try {
      let licenseCopyUrl = data?.licenseCopyUrl; // existing URL fallback

      if (values.licenseCopyUrl && !values.licenseCopyUrl.isRemote) {
        const fileToUpload =
          values.licenseCopyUrl.file || values.licenseCopyUrl;

        // ✅ PDF VALIDATION
        const isPdf =
          fileToUpload?.type === "application/pdf" ||
          fileToUpload?.name?.toLowerCase().endsWith(".pdf");

        if (!isPdf) {
          toast.error("Only PDF files are allowed");
          return;
        }

        const uploadRes = await uploadFileAsync({
          file: fileToUpload,
          UserType: "supplier",
          UserId: userId,
          FileCategory: "documents",
        });

        licenseCopyUrl = uploadRes.data.fileUrl;
        uploadedFileUrl = licenseCopyUrl;
      }

      const payload = {
        ...values,
        supplierProfileId: userId,
        licenseCopyUrl,
      };

      if (data?.id) {
        await update({
          licensingId: data.id,
          ...payload,
        });
        toast.success("License Updated");
      } else {
        await save(payload);
        toast.success("License Saved!");
      }

      navigate("/supplier-profile");
    } catch (err) {
      console.error("Save Error:", err);

      if (uploadedFileUrl) {
        try {
          await deleteFileAsync({ blobName: uploadedFileUrl });
        } catch (deleteErr) {
          console.error("Rollback failed:", deleteErr);
        }
      }

      toast.error("Error saving license information");
    }
  };

  return (
    <div className="min-h-screen bg-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl  text-[var(--color-black)]">
            License & Compliance
          </h1>
          <p className="text-[var(--color-black)] text-sm mt-1">
            Provide your official dealer license and tax-related details to
            verify your business.
          </p>
        </div>

        <FormProvider {...form}>
          <LicenseSection errors={errors} />

          {/* Actions - Right Aligned (End) */}
          <div className="flex justify-end w-full">
            <div className="w-full sm:w-auto">
              <FormActions
                cancelLabel="Cancel"
                submitLabel={data ? "Update License" : "Add License"}
                onSubmit={handleSubmit(onSubmit)}
                disabled={isSaving || isUpdating}
                loading={isSaving || isUpdating}
                onCancel={() => navigate(-1)}
              />
            </div>
          </div>
        </FormProvider>
      </div>
    </div>
  );
}
