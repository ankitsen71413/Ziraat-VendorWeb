import { useEffect, useState } from "react";
import { FormProvider } from "react-hook-form";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";

import {
  useVendorLicenseQuery,
  useVendorLicenseMutation,
  useVendorLicenseUpdateMutation,
} from "../hooks/vendorQueryHooks";

import LicenseSection from "../sections/LicenseSection";
import { useAuth } from "@/providers/AuthContext";
import { useZodForm } from "../hooks/useZodForm";
import FormActions from "../vendorProfileCompletion/components/FormActions";
import { useFileUploadMutation } from "../hooks/useFileUpload";
import { licenseSchema } from "../schemas/licensing.schema";

export default function LicenseScreen() {

  const navigate = useNavigate();
  const location = useLocation();
  const { userId } = useAuth();
  const [loading, setLoading] = useState(false);

  const isSubsequentAdd =
    location.state?.isSubsequentAdd;

  const editType =
    location.state?.editType;

  const editingLicense =
    location.state?.licenseData;

  const { data } =
    useVendorLicenseQuery(userId);

  const { mutateAsync: save, isLoading } =
    useVendorLicenseMutation();

  const { mutateAsync: update } =
    useVendorLicenseUpdateMutation();

  const { mutateAsync: uploadFileAsync } =
    useFileUploadMutation();

  const form =
    useZodForm(licenseSchema);

  const {
    handleSubmit,
    reset,
    formState: { errors },
  } = form;

  const formatDateForInput = (date) => {
    if (!date) return "";
    return date.split("T")[0];
  };

  useEffect(() => {

    if (!data && !editingLicense) return;

    if (editType === "identity") {

      reset({
        gstNumber: location.state?.gst || "",
        panNumber: location.state?.pan || "",
        licenses: [],
      });

      return;
    }

    if (
      editType === "particular-license" &&
      editingLicense
    ) {

      const reverseMapping = {
        PRINCIPAL_AUTHORIZATION: "principalAuth",
        EDUCATION_CERTIFICATE: "educationCert",
        AFFIDAVIT: "affidavit",
        SITE_PLAN: "sitePlan",
      };

      const documentsObject =
        editingLicense.additionalDocuments?.reduce(
          (acc, doc) => {

            const key =
              reverseMapping[doc.documentType];

            if (key) {
              acc[key] = {
                name: doc.fileName,
                url: doc.fileUrl,
                fileUrl: doc.fileUrl,
                isRemote: true,
              };
            }

            return acc;
          },
          {}
        );

      reset({
        gstNumber: data?.gstNumber || "",
        panNumber: data?.panNumber || "",
        licenses: [
          {
            licenseType:
              editingLicense.licenseType?.toLowerCase(),
            licenseNumber:
              editingLicense.licenseNumber,
            startDate:
              formatDateForInput(editingLicense.startDate),
            expiryDate:
              formatDateForInput(editingLicense.expiryDate),
            licenseDocument:
              editingLicense.licenseDocument
                ? {
                    name:
                      editingLicense.licenseDocument.fileName,
                    url:
                      editingLicense.licenseDocument.fileUrl,
                    fileUrl:
                      editingLicense.licenseDocument.fileUrl,
                    isRemote: true,
                  }
                : null,
            documents: documentsObject,
          },
        ],
      });

      return;
    }

    if (data) {
      reset({
        gstNumber: data.gstNumber || "",
        panNumber: data.panNumber || "",
        licenses: [],
      });
    }

  }, [data, editingLicense, editType, location.state]);


  const onSubmit = async (values) => {

    try {
       setLoading(true);

      if (editType === "identity") {

        const payload = {
          licensingId: data?.id || 0,
          supplierProfileId: userId,
          gstNumber: values?.gstNumber || "",
          panNumber: values?.panNumber || "",
          licenses: [],
        };

        await update(payload);

        toast.success("GST & PAN Updated Successfully");

        navigate("/supplier-profile", { replace: true });

        return;
      }

      const lic = values?.licenses?.[0];

      if (!lic?.licenseType) {
        toast.error("Please select a licence type");
        return;
      }

      /* ---------- MAIN FILE ---------- */

      let licenseFileUrl =
        lic?.licenseDocument?.fileUrl ||
        lic?.licenseDocument?.url ||
        "";

      if (
        lic?.licenseDocument &&
        !lic?.licenseDocument?.isRemote
      ) {

        const fileObj =
          lic.licenseDocument.file ||
          lic.licenseDocument;

        const res =
          await uploadFileAsync({
            file: fileObj,
            UserType: "supplier",
            UserId: userId,
            FileCategory: "documents",
          });

        licenseFileUrl =
          res?.data?.fileUrl || "";
      }

      /* ================================
         ✅ ADDITIONAL DOCUMENTS FIX
      ================================= */

      const documentTypeMap = {
        principalAuth: "PRINCIPAL_AUTHORIZATION",
        educationCert: "EDUCATION_CERTIFICATE",
        affidavit: "AFFIDAVIT",
        sitePlan: "SITE_PLAN",
      };

     const additionalDocuments = [];

if (lic?.documents) {

  for (const key in lic.documents) {

    const doc = lic.documents[key];

    if (!doc) continue;

    let fileUrl =
      doc?.fileUrl ||
      doc?.url ||
      "";

    if (!doc?.isRemote) {

      const fileObj =
        doc.file || doc;

      const res =
        await uploadFileAsync({
          file: fileObj,
          UserType: "supplier",
          UserId: userId,
          FileCategory: "documents",
        });

      fileUrl =
        res?.data?.fileUrl || "";
    }

    additionalDocuments.push({
      documentType: documentTypeMap[key],
      fileName: doc?.name || "document",
      fileUrl: fileUrl,
    });

  }

}

      /* ---------- BUILD LICENSE ---------- */

      const licensePayload = {

        licenseId:
          editType === "particular-license"
            ? editingLicense?.id || 0
            : 0,

        licenseType:
          lic.licenseType.toUpperCase(),

        licenseNumber:
          lic?.licenseNumber || "",

        startDate:
          lic?.startDate
            ? new Date(lic.startDate).toISOString()
            : null,

        expiryDate:
          lic?.expiryDate
            ? new Date(lic.expiryDate).toISOString()
            : null,

        licenseDocument: {
          fileName:
            lic?.licenseDocument?.name || "license",
          fileUrl: licenseFileUrl,
        },

        /* ✅ FIXED */
        additionalDocuments: additionalDocuments,
      };

      const payload = {

        licensingId: data?.id || 0,
        supplierProfileId: userId,
        gstNumber: values?.gstNumber || "",
        panNumber: values?.panNumber || "",
        licenses: [licensePayload],
      };

      // console.log("FINAL PAYLOAD:", payload);

      if (!data?.id) {
        await save(payload);
        toast.success("Licence Saved Successfully");
      } else {
        await update(payload);
        toast.success("Licence Section Updated Successfully");
      }

      navigate("/supplier-profile", { replace: true });

    } catch (err) {

      console.error("Licence Save Error:", err);

      toast.error("Error saving licences");

    }
      setLoading(false);
  };

  return (

    <div className="min-h-screen bg-gray-50 md:bg-white p-4 md:p-6">

      <div className="max-w-5xl mx-auto pb-24 md:pb-10">

        <FormProvider {...form}>

          <LicenseSection errors={errors} />

          <div className="mt-8">

            <FormActions
              cancelLabel="Cancel"
              submitLabel={
                editType === "identity"
                  ? "Update GST & PAN"
                  : editType === "particular-license"
                  ? "Update Licence"
                  : isSubsequentAdd
                  ? "Add Licence"
                  : "Save Details"
              }
              onSubmit={handleSubmit(onSubmit)}
              onCancel={() => navigate(-1)}
                loading={loading}   // ✅ ADD THIS

              
            />

          </div>

        </FormProvider>

      </div>

    </div>

  );

}