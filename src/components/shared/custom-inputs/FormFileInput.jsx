import { useRef } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Eye, UploadCloud, X, FileText } from "lucide-react";

export default function FormFileInput({
  name,
  label = "Upload License Copy",
  optional = false,
  error,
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
          <div className="w-full">
            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;

                // Add a flag to identify new files easily if needed
                file.__isNew = true;
                onChange(file);
                clearErrors(name);
              }}
            />

            {/* Main Input Box Container */}
            <div
              className={`
                relative flex items-center justify-between w-full
                bg-[var(--color-white)] 
                rounded-[10px] 
                border transition-all duration-200 ease-in-out
                px-3 py-3
                ${
                  showError
                    ? "border-[var(--color-error)]"
                    : "border-[var(--color-gray)] hover:border-[var(--color-black)]"
                }
              `}
            >
              {/* Left Side: Label / File Name */}
              <div
                onClick={() => {
                  if (!hasFile) fileInputRef.current?.click();
                }}
                className={`
                  flex-1 flex items-center gap-3 overflow-hidden cursor-pointer
                  ${hasFile ? "cursor-default" : "cursor-pointer"}
                `}
              >
                {/* Icon based on state */}
                <div
                  className={`
                   flex items-center justify-center p-2 rounded-lg transition-colors
                  
                `}
                >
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

                {/* Text Content */}
                <div className="flex flex-col truncate pr-2">
                  <span
                    className={`text-sm truncate ${hasFile ? "font-medium text-[var(--color-black)]" : "text-[var(--color-black)] opacity-60"}`}
                  >
                    {hasFile ? value.name || "Uploaded Document" : label}
                  </span>
                  {!hasFile && (
                    <span className="text-[10px] text-[var(--color-black)] opacity-40">
                      {optional ? "Optional" : "Click to browse"}
                    </span>
                  )}
                </div>
              </div>

              {/* Right Side: Actions */}
              <div className="flex items-center gap-2 pl-2 border-l border-[var(--color-gray)] ml-2">
                {hasFile ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        let src = null;

                        // 1. Handle Existing Remote File (e.g. { uri: "https://...", isRemote: true })
                        if (value.isRemote && value.uri) {
                          src = value.uri;
                        }
                        // 2. Handle New Local File (File object)
                        else if (value instanceof File) {
                          src = URL.createObjectURL(value);
                        }

                        if (src) {
                          window.open(src, "_blank");
                        } else {
                          alert("Cannot preview this file.");
                        }
                      }}
                      className="p-1.5 rounded-md hover:bg-[var(--color-black-hover)] text-[var(--color-black)] opacity-60 hover:opacity-100 transition-all"
                      title="Preview in new tab"
                    >
                      <Eye size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onChange(null)}
                      className="p-1.5 rounded-md hover:bg-red-50 text-[var(--color-error)] transition-all"
                      title="Remove"
                    >
                      <X size={18} />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="p-1.5 rounded-md text-[var(--color-primary)] font-medium text-xs hover:bg-[var(--color-secondary)] hover:text-white hover:bg-opacity-5 transition-all whitespace-nowrap"
                  >
                    Upload
                  </button>
                )}
              </div>
            </div>

            {/* Error Message */}
            {showError && (
              <p className="mt-1 ml-1 text-xs text-[var(--color-error)]">
                {"Required Field"}
              </p>
            )}
          </div>
        );
      }}
    />
  );
}
