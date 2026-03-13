// import { useFormContext, useWatch } from "react-hook-form";
// import { Trash2, ChevronDown, ChevronUp, CheckCircle } from "lucide-react";
// import { useState } from "react";

// import FormFileInput from "@/components/shared/custom-inputs/FormFileInput";
// import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
// import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
// import FormDateInput from "@/components/shared/custom-inputs/FormDateInput";

// import {
//   establishmentDocs,
//   licenceOptions,
//   pesticideDocs,
// } from "../constants/constants";

// export default function LicenseItem({
//   index,
//   remove,
//   errors,
//   startDate,
//   today,
// }) {
//   const { control } = useFormContext();

//   const [open, setOpen] = useState(index === 0);

//   const licenseData = useWatch({
//     control,
//     name: `licenses.${index}`,
//   });

//   const licenseErrors = errors?.licenses?.[index] || {};

//   const licenceTypeLabel =
//     licenceOptions.find((l) => l.value === licenseData?.type)?.label || "";

//   const isUploaded = !!licenseData?.file;

//   const showSummary = !open && licenseData?.number;

//   return (
//     <div className="rounded-xl border border-[var(--color-border)] overflow-hidden">

//       {/* HEADER */}
//       <div
//         onClick={() => setOpen(!open)}
//         className="flex items-center justify-between p-4 cursor-pointer bg-[var(--color-muted)] hover:bg-[var(--color-muted)]/70 transition"
//       >
//         <div className="flex flex-wrap items-center gap-4 text-sm font-medium">

//           {!showSummary && (
//             <span>Licence {index + 1}</span>
//           )}

//           {showSummary && (
//             <>
//               <span>
//                 Licence:
//                 <span className="ml-1 text-[var(--color-primary)]">
//                   {licenseData.number}
//                 </span>
//               </span>

//               {licenceTypeLabel && (
//                 <span className="text-[var(--color-muted-text)]">
//                   {licenceTypeLabel}
//                 </span>
//               )}

//               {isUploaded && (
//                 <span className="flex items-center gap-1 text-green-600">
//                   <CheckCircle size={16} />
//                   Uploaded
//                 </span>
//               )}
//             </>
//           )}
//         </div>

//         <div className="flex items-center gap-3">
//           {index !== 0 && (
//             <button
//               type="button"
//               onClick={(e) => {
//                 e.stopPropagation();
//                 remove(index);
//               }}
//               className="text-red-500 hover:text-red-700 transition"
//             >
//               <Trash2 size={18} />
//             </button>
//           )}

//           {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
//         </div>
//       </div>

//       {/* CONTENT */}
//       {open && (
//         <div className="p-5 space-y-6">

//           <div className="grid md:grid-cols-3 gap-5">
//             <SingleSelectInput
//               name={`licenses.${index}.type`}
//               label="Licence Type"
//               options={licenceOptions}
//               error={licenseErrors?.type?.message}
//             />

//             <FormPhoneInput
//               name={`licenses.${index}.number`}
//               label="Licence Number"
//               required
//               errors={licenseErrors?.number}
//               type="licence"
//             />

//             <FormDateInput
//               name="licenseStartDate"
//               label="Licence Start Date"
//               errors={errors?.licenseStartDate?.message}
//             />

//             <FormDateInput
//               name="licenseExpiryDate"
//               label="Licence Expiry Date"
//               errors={errors?.licenseExpiryDate?.message}
//               min={startDate || today}
//             />

//             <FormFileInput
//               name={`licenses.${index}.file`}
//               label="Upload Licence Copy"
//               required
//               accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
//               error={licenseErrors?.file?.message}
//             />
//           </div>

//           {/* Pesticide Docs */}
//           {licenseData?.type === "pesticide" && (
//             <div className="border-t pt-5 space-y-4">
//               <h4 className="font-semibold text-md">
//                 Mandatory Documents for Pesticide Licence
//               </h4>

//               <div className="grid md:grid-cols-2 gap-5">
//                 {pesticideDocs.map((doc) => (
//                   <FormFileInput
//                     key={doc.key}
//                     name={`licenses.${index}.${doc.key}`}
//                     label={doc.label}
//                     required
//                     accept=".pdf,.jpg,.jpeg,.png"
//                     error={licenseErrors?.[doc.key]?.message}
//                   />
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Trade Docs */}
//           {licenseData?.type === "trade" && (
//             <div className="border-t pt-5 space-y-4">
//               <h4 className="font-semibold text-md">
//                 Mandatory Documents for Trade Licence
//               </h4>

//               <div className="grid md:grid-cols-2 gap-5">
//                 {establishmentDocs.map((doc) => (
//                   <FormFileInput
//                     key={doc.key}
//                     name={`licenses.${index}.${doc.key}`}
//                     label={doc.label}
//                     required
//                     accept=".pdf,.jpg,.jpeg,.png"
//                     error={licenseErrors?.[doc.key]?.message}
//                   />
//                 ))}
//               </div>
//             </div>
//           )}

//         </div>
//       )}
//     </div>
//   );
// }

import { useFormContext, useWatch } from "react-hook-form";

import FormFileInput from "@/components/shared/custom-inputs/FormFileInput";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import FormDateInput from "@/components/shared/custom-inputs/FormDateInput";

import {
  establishmentDocs,
  licenceOptions,
  pesticideDocs,
} from "../constants/constants";

export default function LicenseItem({ errors }) {
  const { control } = useFormContext();

  const licenseData = useWatch({
    control,
    name: "licenseForm",
  });

  return (
    <div className="rounded-xl border border-[var(--color-border)] p-4 sm:p-6 space-y-6">

      {/* MAIN FORM */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">

        <SingleSelectInput
          name="licenseForm.type"
          label="Licence Type"
          options={licenceOptions}
          error={errors?.licenseForm?.type?.message}
        />

        <FormPhoneInput
          name="licenseForm.number"
          label="Licence Number"
          required
          errors={errors?.licenseForm?.number}
          type="licence"
        />

        <FormDateInput
          name="licenseForm.licenseStartDate"
          label="Licence Start Date"
          errors={errors?.licenseForm?.licenseStartDate?.message}
        />

        <FormDateInput
          name="licenseForm.licenseExpiryDate"
          label="Licence Expiry Date"
          errors={errors?.licenseForm?.licenseExpiryDate?.message}
        />

        <FormFileInput
          name="licenseForm.file"
          label="Upload Licence Copy"
          required
          accept=".pdf,.jpg,.jpeg,.png"
          error={errors?.licenseForm?.file?.message}
        />

      </div>

      {/* PESTICIDE DOCS */}
      {licenseData?.type === "pesticide" && (
        <div className="border-t pt-5 space-y-4">

          <h4 className="font-semibold text-sm sm:text-md">
            Mandatory Documents for Pesticide Licence
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {pesticideDocs.map((doc) => (
              <FormFileInput
                key={doc.key}
                name={`licenseForm.${doc.key}`}
                label={doc.label}
                required
                accept=".pdf,.jpg,.jpeg,.png"
                error={errors?.licenseForm?.[doc.key]?.message}
              />
            ))}
          </div>

        </div>
      )}

      {/* TRADE DOCS */}
      {licenseData?.type === "trade" && (
        <div className="border-t pt-5 space-y-4">

          <h4 className="font-semibold text-sm sm:text-md">
            Mandatory Documents for Trade Licence
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {establishmentDocs.map((doc) => (
              <FormFileInput
                key={doc.key}
                name={`licenseForm.${doc.key}`}
                label={doc.label}
                required
                accept=".pdf,.jpg,.jpeg,.png"
                error={errors?.licenseForm?.[doc.key]?.message}
              />
            ))}
          </div>

        </div>
      )}

    </div>
  );
}