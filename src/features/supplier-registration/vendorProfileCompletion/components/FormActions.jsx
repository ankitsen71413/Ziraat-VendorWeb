import React from "react";
import { Loader2 } from "lucide-react";

export default function FormActions({
  cancelLabel,
  submitLabel = "Submit",
  onSubmit,
  onCancel,
  disabled = false,
  loading = false,
}) {
  const showCancel = Boolean(cancelLabel && onCancel);
  const isDisabled = disabled || loading;

  return (
    <div className={`
      w-full mt-6 flex gap-3 
      ${showCancel ? "flex-col-reverse sm:flex-row" : "flex-col sm:flex-row sm:justify-start"}
    `}>
      
      {/* Cancel Button */}
      {showCancel && (
        <button
          type="button"
          onClick={onCancel}
          disabled={isDisabled}
          className={`
            flex-1 sm:flex-none sm:min-w-[120px]
            px-4 py-2 text-sm font-medium rounded-lg border transition-all duration-200
            ${isDisabled 
              ? "opacity-50 cursor-not-allowed bg-transparent border-[var(--color-gray)] text-[var(--color-gray)]" 
              : "bg-transparent border-[var(--color-gray)] text-[var(--color-black)] hover:bg-[var(--color-black-hover)] hover:border-[var(--color-black)]"
            }
          `}
        >
          {cancelLabel}
        </button>
      )}

      {/* Submit Button */}
      <button
        type="button"
        onClick={onSubmit}
        disabled={isDisabled}
        className={`
          flex items-center justify-center gap-2
          px-5 py-2 text-sm font-medium rounded-lg shadow-sm transition-all duration-200
          ${showCancel ? "flex-1 sm:flex-none" : "w-full sm:w-auto"}
          sm:min-w-[140px]
          ${isDisabled
            ? "opacity-70 cursor-not-allowed bg-[var(--color-primary)] text-[var(--color-white)]"
            : "bg-[var(--color-primary)] text-[var(--color-white)] hover:bg-[var(--color-primary-hover)] hover:shadow-md active:scale-[0.98]"
          }
        `}
      >
        {loading && <Loader2 size={14} className="animate-spin" />}
        {loading ? "Processing..." : submitLabel}
      </button>
      
    </div>
  );
}