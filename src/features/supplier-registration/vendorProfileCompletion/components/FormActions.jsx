import ContentWrapper from "@/components/shared/ContentWrapper";
import { colors } from "@mui/material";
import React from "react";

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
   <ContentWrapper >

     <div
      style={{
        width: "100%",
        marginTop: 16,
        display: "flex",
        flexDirection: showCancel ? "row" : "column",
        gap: 14,
        alignItems: showCancel ? "stretch" : "center",
        padding: 0,
      }}
    >
      {/* Cancel Button */}
      {showCancel && (
        <button
          type="button"
          onClick={onCancel}
          disabled={isDisabled}
          style={{
            flex: 1,
            borderRadius: 12,
            border: `1px solid ${colors.darkHover}`,
            backgroundColor: "transparent",
            color: colors.dark,
            height: 44,
            cursor: isDisabled ? "not-allowed" : "pointer",
            opacity: isDisabled ? 0.6 : 1,
          }}
        >
          {cancelLabel}
        </button>
      )}

      {/* Submit Button */}
      <button
        type="button"
        onClick={onSubmit}
        disabled={isDisabled}
        style={{
          flex: showCancel ? 1 : undefined,
          width: showCancel ? undefined : "60%",
          borderRadius: 12,
          backgroundColor: colors.primary,
          color: colors.light,
          height: 44,
          border: "none",
          cursor: isDisabled ? "not-allowed" : "pointer",
          opacity: isDisabled ? 0.6 : 1,
          boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {loading ? "Submitting..." : submitLabel}
      </button>
    </div>
   </ContentWrapper>
  );
}
