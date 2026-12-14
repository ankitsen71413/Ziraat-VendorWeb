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

  const existingLicenses =
    location.state?.existingLicenses || [];

  const { data } =
    useVendorLicenseQuery(userId);

  const { mutateAsync: save } =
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



  /* =====================================
     ✅ DUPLICATE LICENSE CHECK FUNCTION
  ====================================== */

 const isDuplicateLicenseType = (
  selectedType
) => {

  /* fallback safety */
  const licensesList =
    existingLicenses?.length
      ? existingLicenses
      : data?.licenses || [];

  if (!licensesList.length)
    return false;

  return licensesList.some(
    (lic) => {

      /* ignore current editing license */
      if (
        editType ===
          "particular-license" &&
        lic.id ===
          editingLicense?.id
      ) {
        return false;
      }

      return (
        lic.licenseType
          ?.toLowerCase()
          ===
        selectedType
          ?.toLowerCase()
      );

    }
  );

};



//  const onSubmit = async (values) => {

//   try {

//     const lic =
//       values?.licenses?.[0];

//     if (!lic?.licenseType) {

//       toast.error(
//         "Please select a licence type"
//       );

//       return;

//     }

//     /* ============================
//        ✅ DUPLICATE CHECK FIRST
//     ============================ */

//     const duplicateFound =
//       isDuplicateLicenseType(
//         lic.licenseType
//       );

//     if (duplicateFound) {

//       toast.error(
//         "“Licence type already exists. Try selecting another type"
//       );

//       return;   // ✅ loader never started

//     }

//     /* ============================
//        ✅ START LOADER AFTER CHECK
//     ============================ */

//     setLoading(true);

//     if (editType === "identity") {

//       const payload = {
//         licensingId: data?.id || 0,
//         supplierProfileId: userId,
//         gstNumber: values?.gstNumber || "",
//         panNumber: values?.panNumber || "",
//         licenses: [],
//       };

//       await update(payload);

//       toast.success(
//         "GST & PAN Updated Successfully"
//       );

//       navigate(
//         "/supplier-profile",
//         { replace: true }
//       );

//       return;

//     }

//     /* ---------- FILE UPLOAD ---------- */

//     let licenseFileUrl =
//       lic?.licenseDocument?.fileUrl ||
//       lic?.licenseDocument?.url ||
//       "";

//     if (
//       lic?.licenseDocument &&
//       !lic?.licenseDocument?.isRemote
//     ) {

//       const fileObj =
//         lic.licenseDocument.file ||
//         lic.licenseDocument;

//       const res =
//         await uploadFileAsync({
//           file: fileObj,
//           UserType: "supplier",
//           UserId: userId,
//           FileCategory: "documents",
//         });

//       licenseFileUrl =
//         res?.data?.fileUrl || "";
//     }

//     /* ---------- PAYLOAD ---------- */

//     const licensePayload = {

//       licenseId:
//         editType ===
//         "particular-license"
//           ? editingLicense?.id || 0
//           : 0,

//       licenseType:
//         lic.licenseType.toUpperCase(),

//       licenseNumber:
//         lic?.licenseNumber || "",

//       startDate:
//         lic?.startDate
//           ? new Date(
//               lic.startDate
//             ).toISOString()
//           : null,

//       expiryDate:
//         lic?.expiryDate
//           ? new Date(
//               lic.expiryDate
//             ).toISOString()
//           : null,

//       licenseDocument: {
//         fileName:
//           lic?.licenseDocument
//             ?.name || "license",
//         fileUrl: licenseFileUrl,
//       },

//       additionalDocuments: [],
//     };

//     const payload = {

//       licensingId:
//         data?.id || 0,

//       supplierProfileId:
//         userId,

//       gstNumber:
//         values?.gstNumber || "",

//       panNumber:
//         values?.panNumber || "",

//       licenses: [licensePayload],
//     };

//     if (!data?.id) {

//       await save(payload);

//       toast.success(
//         "Licence Saved Successfully"
//       );

//     } else {

//       await update(payload);

//       toast.success(
//         "Licence Section Updated Successfully"
//       );

//     }

//     navigate(
//       "/supplier-profile",
//       { replace: true }
//     );

//   } catch (err) {

//     console.error(
//       "Licence Save Error:",
//       err
//     );

//     toast.error(
//       "Error saving licences"
//     );

//   } finally {

//     /* ✅ ALWAYS STOP LOADER */

//     setLoading(false);

//   }

// };

const onSubmit = async (values) => {

  try {

    /* ============================
       ✅ GST / PAN UPDATE
    ============================ */

    if (editType === "identity") {

      setLoading(true);

      const payload = {
        licensingId: data?.id || 0,
        supplierProfileId: userId,
        gstNumber: values?.gstNumber || "",
        panNumber: values?.panNumber || "",
        licenses: [],
      };

      await update(payload);

      toast.success(
        "GST & PAN Updated Successfully"
      );

      navigate(
        "/supplier-profile",
        { replace: true }
      );

      return;
    }

    /* ============================
       ✅ LICENSE MODE
    ============================ */

    const lic =
      values?.licenses?.[0];

    if (!lic?.licenseType) {

      toast.error(
        "Please select a licence type"
      );

      return;

    }

    /* ============================
       ✅ DUPLICATE CHECK
    ============================ */

    const duplicateFound =
      isDuplicateLicenseType(
        lic.licenseType
      );

    if (duplicateFound) {

      toast.error(
        "Licence type already exists. Try selecting another type"
      );

      return;

    }

    setLoading(true);

    /* ============================
       ✅ MAIN LICENSE FILE
    ============================ */

    const extractUploadedUrl = (res) =>
      typeof res === "string"
        ? res
        : res?.data && typeof res.data === "string"
          ? res.data
          : res?.fileUrl || res?.url || res?.data?.fileUrl || "";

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

      licenseFileUrl = extractUploadedUrl(res);
      if (!licenseFileUrl) {
        throw new Error("Failed to upload licence document.");
      }
    }

    /* ============================
       ✅ ADDITIONAL DOCUMENTS FIX
    ============================ */

    const documentTypeMap = {
      principalAuth:
        "PRINCIPAL_AUTHORIZATION",
      educationCert:
        "EDUCATION_CERTIFICATE",
      affidavit:
        "AFFIDAVIT",
      sitePlan:
        "SITE_PLAN",
    };

    const additionalDocuments = [];

    if (lic?.documents) {

      for (const key in lic.documents) {

        const doc =
          lic.documents[key];

        if (!doc) continue;

        let fileUrl =
          doc?.fileUrl ||
          doc?.url ||
          "";

        /* Upload only if new file */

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

          fileUrl = extractUploadedUrl(res);
          if (!fileUrl) {
            throw new Error("Failed to upload supporting document.");
          }
        }

        additionalDocuments.push({

          documentType:
            documentTypeMap[key],

          fileName:
            doc?.name || "document",

          fileUrl: fileUrl,

        });

      }

    }

    /* ============================
       ✅ LICENSE PAYLOAD
    ============================ */

    const licensePayload = {

      licenseId:
        editType ===
        "particular-license"
          ? editingLicense?.id || 0
          : 0,

      licenseType:
        lic.licenseType.toUpperCase(),

      licenseNumber:
        lic?.licenseNumber || "",

      startDate:
        lic?.startDate
          ? new Date(
              lic.startDate
            ).toISOString()
          : null,

      expiryDate:
        lic?.expiryDate
          ? new Date(
              lic.expiryDate
            ).toISOString()
          : null,

      licenseDocument: {

        fileName:
          lic?.licenseDocument?.name ||
          "license",

        fileUrl: licenseFileUrl,

      },

      /* ✅ NOW INCLUDED */

      additionalDocuments:
        additionalDocuments,

    };

    const payload = {

      licensingId:
        data?.id || 0,

      supplierProfileId:
        userId,

      gstNumber:
        values?.gstNumber || "",

      panNumber:
        values?.panNumber || "",

      licenses: [licensePayload],

    };

    /* ============================
       ✅ SAVE / UPDATE
    ============================ */

    if (!data?.id) {

      await save(payload);

      toast.success(
        "Licence Saved Successfully"
      );

    } else {

      await update(payload);

      toast.success(
        "Licence Section Updated Successfully"
      );

    }

    navigate(
      "/supplier-profile",
      { replace: true }
    );

  } catch (err) {

    console.error(
      "Licence Save Error:",
      err
    );

    toast.error(
      "Error saving licences"
    );

  } finally {

    setLoading(false);

  }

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
                  : editType ===
                    "particular-license"
                  ? "Update Licence"
                  : isSubsequentAdd
                  ? "Add Licence"
                  : "Save Details"
              }
              onSubmit={
                handleSubmit(onSubmit)
              }
              onCancel={() =>
                navigate(-1)
              }
              loading={loading}
            />

          </div>

        </FormProvider>

      </div>

    </div>

  );

}