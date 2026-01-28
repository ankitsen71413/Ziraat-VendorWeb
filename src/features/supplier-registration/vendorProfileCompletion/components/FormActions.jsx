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
    <div className="w-full mt-6 flex gap-3">
      {/* Cancel Button */}
      {showCancel && (
        <button
          type="button"
          onClick={onCancel}
          disabled={isDisabled}
          className="
            flex-1
            px-4 py-3
            text-sm font-medium
            rounded-md
            border
            border-gray-300
            text-gray-700
            bg-white
            disabled:opacity-50
            disabled:cursor-not-allowed
          "
        >
          {cancelLabel}
        </button>
      )}

      {/* Submit Button */}
      <button
        type="button"
        onClick={onSubmit}
        disabled={isDisabled}
        className="
          flex-1
          px-4 py-3
          text-sm font-medium
          rounded-md
          bg-[var(--color-primary)]
          text-white
          disabled:opacity-50
          disabled:cursor-not-allowed
          flex items-center justify-center gap-2
        "
      >
        {loading && <Loader2 size={16} className="animate-spin" />}
        {loading ? "Processing..." : submitLabel}
      </button>
    </div>
  );
}
