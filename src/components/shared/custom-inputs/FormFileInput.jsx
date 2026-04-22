// import { useRef } from "react";
// import { Controller, useFormContext } from "react-hook-form";
// import { Eye, UploadCloud, X, FileText, Download } from "lucide-react";

// export default function FormFileInput({
//   name,
//   label = "Upload Licence Copy",
//   optional = false,
//   error,
//   accept = ".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png",
// }) {
//   const fileInputRef = useRef(null);
//   const { control, clearErrors } = useFormContext();

//   return (
//     <Controller
//       name={name}
//       control={control}
//       render={({ field: { value, onChange }, fieldState }) => {
//         const hasFile = !!value;
//         const showError = !optional && (fieldState.error || error);

//         return (
//           <div className="w-full flex flex-col gap-1.5">
//             {/* Top Label */}
//             <label className="text-sm font-medium text-gray-800">
//               {label}
//               {!optional && <span className="ml-1 text-red-500">*</span>}
//             </label>

//             {/* Hidden file input */}
//             {/* <input
//               ref={fileInputRef}
//               type="file"
//               className="hidden"
//               onChange={(e) => {
//                 const file = e.target.files?.[0];
//                 if (!file) return;

//                 // Add a flag to identify new files easily if needed
//                 file.__isNew = true;
//                 onChange(file);
//                 clearErrors(name);
//               }}
//             /> */}
//             <input
//               ref={fileInputRef}
//               type="file"
//               accept={accept} // ✅ THIS enforces PDF filter in system dialog
//               className="hidden"
//               style={{
//                 border: `1px solid ${
//                   showError ? "var(--color-error)" : "rgba(0,0,0,0.4)"
//                 }`,
//               }}
//               onChange={(e) => {
//                 const file = e.target.files?.[0];
//                 if (!file) return;

//                 // const isPdf =
//                 //   file.type === "application/pdf" ||
//                 //   file.name.toLowerCase().endsWith(".pdf");

//                 // if (!isPdf) {
//                 //   alert("Only PDF files are allowed.");
//                 //   e.target.value = "";
//                 //   return;
//                 // }

//                 file.__isNew = true;
//                 onChange(file);
//                 clearErrors(name);
//               }}
//             />

//             {/* Main Input Box Container */}
//             <div
//               className={`
//                 relative flex items-center justify-between w-full
//                 bg-[var(--color-white)]
//                 rounded-lg
//                 border transition-all duration-200 ease-in-out
//                 px-3 min-h-[52px] text-sm

//               `}
//             >
//               {/* Left Side: Label / File Name */}
//               <div
//                 onClick={() => {
//                   if (!hasFile) fileInputRef.current?.click();
//                 }}
//                 className={`flex-1 flex items-center gap-3 overflow-hidden cursor-pointer ${hasFile ? "cursor-default" : "cursor-pointer"}`}
//               >
//                 {/* Icon based on state */}
//                 <div className="flex items-center justify-center p-2 rounded-lg transition-colors">
//                   {hasFile ? (
//                     <FileText
//                       size={20}
//                       className="text-[var(--color-secondary)]"
//                     />
//                   ) : (
//                     <UploadCloud
//                       size={20}
//                       className="text-[var(--color-black)] opacity-40"
//                     />
//                   )}
//                 </div>

//                 {/* Text Content */}
//                 <div className="flex flex-col truncate pr-2">
//                   <span
//                     className={`text-sm truncate ${hasFile ? "font-medium text-[var(--color-black)]" : "text-[var(--color-black)] opacity-60"}`}
//                   >
//                     {hasFile
//                       ? value instanceof File
//                         ? value.name
//                         : typeof value === "string"
//                           ? value.split("/").pop()
//                           : value?.name || "Uploaded Document"
//                       : label}
//                   </span>
//                   {!hasFile && (
//                     <span className="text-[10px] text-[var(--color-black)] opacity-40">
//                       {optional ? "Optional" : "Click to browse"}
//                     </span>
//                   )}
//                 </div>
//               </div>

//               {/* Right Side: Actions */}
//               <div className="flex items-center gap-0 pl-2 border-l border-[var(--color-gray)] ml-2">
//                 {hasFile ? (
//                   <>
//                     <button
//                       type="button"
//                       onClick={() => {
//                         let src = null;

//                         if (typeof value === "string") {
//                           src = value;
//                         } else if (value?.isRemote && value?.uri) {
//                           src = value.uri;
//                         } else if (value instanceof File) {
//                           src = URL.createObjectURL(value);
//                         }

//                         if (src) {
//                           const link = document.createElement("a");
//                           link.href = src;

//                           const fileName =
//                             value?.name ||
//                             src.split("/").pop()?.split("?")[0] ||
//                             "download";

//                           link.download = fileName;

//                           document.body.appendChild(link);
//                           link.click();
//                           document.body.removeChild(link);
//                         } else {
//                           alert("Cannot download file.");
//                         }
//                       }}
//                       className="p-1 text-[var(--color-secondary)] transition-all"
//                     >
//                       <Download size={18} />
//                     </button>

//                     <button
//                       type="button"
//                       onClick={() => onChange(null)}
//                       className="p-1.5 rounded-md hover:bg-red-50 text-[var(--color-error)] transition-all"
//                       title="Remove"
//                     >
//                       <X size={18} />
//                     </button>
//                   </>
//                 ) : (
//                   <button
//                     type="button"
//                     onClick={() => fileInputRef.current?.click()}
//                     className="p-1.5 rounded-md text-[var(--color-primary)] font-medium text-xs hover:bg-[var(--color-secondary)] hover:text-white hover:bg-opacity-5 transition-all whitespace-nowrap"
//                   >
//                     Upload
//                   </button>
//                 )}
//               </div>
//             </div>

//             {showError && (
//               <p className="mt-1 ml-1 text-xs text-[var(--color-error)]">
//                 {fieldState.error?.message}
//               </p>
//             )}
//           </div>
//         );
//       }}
//     />
//   );
// }
import { useRef } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { UploadCloud, X, FileText, Download } from "lucide-react";

export default function FormFileInput({
  name,
  label = "Upload Licence Copy",
  optional = false,
  error,
  accept = ".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png",
  hint = "Allowed formats: PDF, JPG, PNG. Max file size 5MB.",
}) {
  const fileInputRef = useRef(null);
  const { control, clearErrors } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { value, onChange }, fieldState }) => {
        const hasFile = !!value;
        const showError = !optional && (fieldState.error || error);

        return (
          <div className="w-full flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-800">
              {label}
              {!optional && <span className="ml-1 text-red-500">*</span>}
            </label>

            <input
              ref={fileInputRef}
              type="file"
              accept={accept}
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;

                file.__isNew = true;
                onChange(file);
                clearErrors(name);
              }}
            />

            <div className="relative flex items-center justify-between w-full bg-[var(--color-white)] rounded-lg border px-3 min-h-[52px] text-sm">
              {/* Left */}
              <div
                onClick={() => {
                  if (!hasFile) fileInputRef.current?.click();
                }}
                className={`flex-1 flex items-center gap-3 overflow-hidden ${hasFile ? "cursor-default" : "cursor-pointer"}`}
              >
                <div className="flex items-center justify-center p-2 rounded-lg">
                  {hasFile ? (
                    <FileText
                      size={20}
                      className="text-[var(--color-secondary)]"
                    />
                  ) : (
                    
                    <UploadCloud
                      size={20}
                      className="text-[var(--color-black)] opacity-40"
                    />
                  )}
                </div>

                <div className="flex flex-col truncate pr-2">
                  <span
                    className={`text-sm truncate ${hasFile ? "font-medium text-[var(--color-black)]" : "text-[var(--color-black)] opacity-60"}`}
                  >
                    {hasFile
                      ? value instanceof File
                        ? value.name
                        : typeof value === "string"
                          ? value.split("/").pop()
                          : value?.name || "Uploaded Document"
                      : label}
                  </span>

                  {!hasFile && (
                    <span className="text-[10px] text-[var(--color-black)] opacity-40">
                      {optional ? "Optional" : "Click to browse"}
                    </span>
                  )}
                </div>
              </div>

              {/* Right */}
              <div className="flex items-center gap-0 pl-2 border-l border-[var(--color-gray)] ml-2">
                {hasFile ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        let src = null;

                        if (typeof value === "string") src = value;
                        else if (value?.isRemote && value?.uri) src = value.uri;
                        else if (value instanceof File)
                          src = URL.createObjectURL(value);

                        if (src) {
                          const link = document.createElement("a");
                          link.href = src;

                          const fileName =
                            value?.name ||
                            src.split("/").pop()?.split("?")[0] ||
                            "download";

                          link.download = fileName;

                          document.body.appendChild(link);
                          link.click();
                          document.body.removeChild(link);
                        }
                      }}
                      className="p-1 text-[var(--color-secondary)]"
                    >
                      {/* <Download size={18} /> */}
                    </button>

                    <button
                      type="button"
                      onClick={() => onChange(null)}
                      className="p-1.5 rounded-md hover:bg-red-50 text-[var(--color-error)]"
                    >
                      <X size={18} />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="p-1.5 rounded-md text-[var(--color-primary)] text-xs"
                  >
                    Upload
                  </button>
                )}
              </div>
            </div>

            {/* ✅ Hint */}
            {hint && !showError && (
              <p className="text-xs text-gray-500">{hint}</p>
            )}

            {/* Error */}
            {showError && (
              <p className="text-xs text-[var(--color-error)]">
                {fieldState.error?.message}
              </p>
            )}
          </div>
        );
      }}
    />
  );
}
