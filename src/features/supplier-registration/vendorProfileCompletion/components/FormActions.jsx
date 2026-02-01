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
    <div className="mt-6 flex gap-3 justify-end">
      {/* Cancel Button */}
      {showCancel && (
        <button
          type="button"
          onClick={onCancel}
          disabled={isDisabled}
          className="
            inline-flex
            items-center
            justify-center
            px-4 py-1.5
            text-sm font-medium
            rounded-md
            border border-gray-300
            text-gray-700
            bg-white
            hover:bg-gray-50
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
          inline-flex
          items-center
          justify-center
          gap-2
          px-4 py-1.5
          text-sm font-medium
          rounded-md
          bg-[var(--color-primary)]
          text-white
          hover:bg-[var(--color-primary-hover)]
          disabled:opacity-50
          disabled:cursor-not-allowed
        "
      >
        {loading && <Loader2 size={16} className="animate-spin" />}
        {loading ? "Processing..." : submitLabel}
      </button>
    </div>
  );
}
