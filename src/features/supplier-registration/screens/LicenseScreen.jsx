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

  // console.log(data.id,"licdnsedId");
  

  const { mutateAsync: save, isPending: isSaving } = useVendorLicenseMutation();

  const { mutateAsync: update, isPending: isUpdating } =
    useVendorLicenseUpdateMutation();

  const { mutateAsync: uploadFileAsync } = useFileUploadMutation();

  const { mutateAsync: deleteFileAsync } = useFileDeleteMutation();

  const form = useZodForm("");
  const {
    setValue,
    handleSubmit,
    formState: { errors },
  } = form;

  // Initialize form with existing data
useEffect(() => {
  if (!data) return;

  setValue("gstNumber", data.gstNumber || "");
  setValue("panNumber", data.panNumber || "");

  if (data.licenses?.length > 0) {
    const formattedLicenses = data.licenses.map((lic) => {
      const documents = {};

      lic.additionalDocuments?.forEach((doc) => {
        const base = {
          name: doc.fileName,
          url: doc.fileUrl,
          isRemote: true,
        };

        if (doc.documentType === "PRINCIPAL_AUTHORIZATION") {
          documents.principalAuth = base;
        }

        if (doc.documentType === "EDUCATION_CERTIFICATE") {
          documents.education = base;
        }

        if (doc.documentType === "AFFIDAVIT") {
          documents.affidavit = base;
        }

        if (doc.documentType === "SITE_PLAN") {
          documents.sitePlan = base;
        }
      });

      return {
        id: lic.id, // ✅ IMPORTANT (for update)

        licenseType: lic.licenseType.toLowerCase(),
        licenseNumber: lic.licenseNumber,

        startDate: lic.startDate
          ? new Date(lic.startDate).toISOString().split("T")[0]
          : "",

        expiryDate: lic.expiryDate
          ? new Date(lic.expiryDate).toISOString().split("T")[0]
          : "",

        licenseDocument: {
          name: lic.licenseDocument?.fileName,
          url: lic.licenseDocument?.fileUrl,
          isRemote: true,
        },

        documents,
      };
    });

    setValue("licenses", formattedLicenses);
  }
}, [data, setValue]);


 const onSubmit = async (values) => {
  console.log(values, "FORM VALUES");

  let uploadedFiles = [];

  try {
    // 🔥 STEP 1: Upload files
    const updatedLicenses = await Promise.all(
      values.licenses.map(async (lic) => {
        let licenseFileUrl = lic.licenseDocument?.url || null;

        // ✅ Upload main file
        if (lic.licenseDocument && !lic.licenseDocument?.isRemote) {
          const file = lic.licenseDocument.file || lic.licenseDocument;

          const res = await uploadFileAsync({
            file,
            UserType: "supplier",
            UserId: userId,
            FileCategory: "documents",
          });

          licenseFileUrl = res.data.fileUrl;
          uploadedFiles.push(licenseFileUrl);
        }

        // ✅ Additional docs
        const documents = {};

        if (lic.documents) {
          for (const key in lic.documents) {
            const docFile = lic.documents[key];
            if (!docFile) continue;

            if (!docFile?.isRemote) {
              const file = docFile.file || docFile;

              const res = await uploadFileAsync({
                file,
                UserType: "supplier",
                UserId: userId,
                FileCategory: "documents",
              });

              const fileUrl = res.data.fileUrl;

              documents[key] = {
                name: file.name,
                url: fileUrl,
              };

              uploadedFiles.push(fileUrl);
            } else {
              documents[key] = {
                name: docFile.name,
                url: docFile.url,
              };
            }
          }
        }

        return {
          ...lic,
          licenseDocument: {
            name: lic.licenseDocument?.name,
            url: licenseFileUrl,
          },
          documents,
        };
      })
    );

    // 🔥 STEP 2: BUILD PAYLOAD (FINAL FIXED)
    const payload = {
      licensingId: data?.id || 0, // ✅ REQUIRED
      supplierProfileId: userId,
      gstNumber: values.gstNumber,
      panNumber: values.panNumber,

      licenses: updatedLicenses.map((lic) => {
        const additionalDocuments = [];
        const type = lic.licenseType?.toLowerCase();

        // ✅ PESTICIDE
        if (type === "pesticide") {
          if (lic.documents?.principalAuth?.url) {
            additionalDocuments.push({
              documentType: "PRINCIPAL_AUTHORIZATION",
              fileName: lic.documents.principalAuth.name,
              fileUrl: lic.documents.principalAuth.url,
            });
          }

          if (lic.documents?.education?.url) {
            additionalDocuments.push({
              documentType: "EDUCATION_CERTIFICATE",
              fileName: lic.documents.education.name,
              fileUrl: lic.documents.education.url,
            });
          }
        }

        // ✅ TRADE
        if (type === "trade") {
          if (lic.documents?.affidavit?.url) {
            additionalDocuments.push({
              documentType: "AFFIDAVIT",
              fileName: lic.documents.affidavit.name,
              fileUrl: lic.documents.affidavit.url,
            });
          }

          if (lic.documents?.sitePlan?.url) {
            additionalDocuments.push({
              documentType: "SITE_PLAN",
              fileName: lic.documents.sitePlan.name,
              fileUrl: lic.documents.sitePlan.url,
            });
          }
        }

        return {
          licenseId: lic.id || 0, // ✅ CRITICAL FIX
          licenseType: lic.licenseType.toUpperCase(),
          licenseNumber: lic.licenseNumber,
          startDate: lic.startDate,
          expiryDate: lic.expiryDate,

          licenseDocument: {
            fileName: lic.licenseDocument?.name,
            fileUrl: lic.licenseDocument?.url,
          },

          additionalDocuments,
        };
      }),
    };

    console.log("FINAL PAYLOAD:", JSON.stringify(payload, null, 2));

    // 🔥 STEP 3: API CALL
    if (data?.id) {
      await update(payload); // ✅ correct
      toast.success("Licence Updated");
    } else {
      await save(payload);
      toast.success("Licence Saved");
    }

    navigate("/supplier-profile");
  } catch (err) {
    console.error("ERROR:", err);

    // 🔥 rollback
    for (const fileUrl of uploadedFiles) {
      try {
        await deleteFileAsync({ blobName: fileUrl });
      } catch (e) {
        console.error("Rollback failed:", e);
      }
    }

    toast.error("Error saving license information");
  }
};

  // const onSubmit = async (values) => {
  //   console.log(values, "values in licence screen+++");

  //   let uploadedFileUrl = null;

  //   try {
  //     let licenseCopyUrl = data?.licenseCopyUrl;

  //     if (values.licenseCopyUrl && !values.licenseCopyUrl.isRemote) {
  //       const fileToUpload =
  //         values.licenseCopyUrl.file || values.licenseCopyUrl;

  //       const isPdf =
  //         fileToUpload?.type === "application/pdf" ||
  //         fileToUpload?.name?.toLowerCase().endsWith(".pdf");

  //       if (!isPdf) {
  //         toast.error("Only PDF files are allowed");
  //         return;
  //       }

  //       const uploadRes = await uploadFileAsync({
  //         file: fileToUpload,
  //         UserType: "supplier",
  //         UserId: userId,
  //         FileCategory: "documents",
  //       });

  //       licenseCopyUrl = uploadRes.data.fileUrl;
  //       uploadedFileUrl = licenseCopyUrl;
  //     }

  //     const payload = {
  //       ...values,
  //       supplierProfileId: userId,
  //       licenseCopyUrl,                                     
  //     };

  //     if (data?.id) {
  //       await update({
  //         licensingId: data.id,
  //         ...payload,
  //       });
  //       toast.success("Licence Updated");
  //     } else {
  //       await save(payload);
  //       toast.success("Licence Saved!");
  //     }

  //     navigate("/supplier-profile");
  //   } catch (err) {
  //     console.error("Save Error:", err);

  //     if (uploadedFileUrl) {
  //       try {
  //         await deleteFileAsync({ blobName: uploadedFileUrl });
  //       } catch (deleteErr) {
  //         console.error("Rollback failed:", deleteErr);
  //       }
  //     }

  //     toast.error("Error saving license information");
  //   }
  // };

  return (
    <div className="min-h-screen bg-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl  text-[var(--color-black)]">
            Licence & Compliance
          </h1>
          <p className="text-[var(--color-black)] text-sm mt-1">
            Provide your official dealer licence and tax-related details to
            verify your business.
          </p>
        </div>

        <FormProvider {...form}>
          <LicenseSection errors={errors} />

          <div className="flex justify-end w-full">
            <div className="w-full sm:w-auto">
              <FormActions
                cancelLabel="Cancel"
                submitLabel={data ? "Update Changes" : "Save Changes"}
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
