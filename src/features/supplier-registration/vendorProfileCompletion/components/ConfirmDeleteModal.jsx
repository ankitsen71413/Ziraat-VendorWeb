import { colors } from "@mui/material";

export default function ConfirmDeleteModal({
  visible,
  title = "Delete item?",
  description = "This action cannot be undone.",
  confirmText = "Delete",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  loading = false,
}) {
  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        zIndex: 1000,
      }}
      onClick={onCancel} // click outside to close
    >
      {/* Modal Card */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 420,
          borderRadius: 16,
          backgroundColor: colors.light,
          padding: 24,
        }}
      >
        {/* Title */}
        <p
          style={{
            fontSize: 18,
            fontWeight: 600,
            marginBottom: 8,
            color: colors.dark,
          }}
        >
          {title}
        </p>

        {/* Description */}
        <p
          style={{
            fontSize: 14,
            marginBottom: 24,
            color: colors.neutral,
          }}
        >
          {description}
        </p>

        {/* Actions */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 16,
          }}
        >
          <button
            type="button"
            onClick={onCancel}
            style={{
              padding: "8px 16px",
              borderRadius: 8,
              background: "transparent",
              border: "none",
              cursor: "pointer",
            }}
          >
            <p
              style={{
                fontWeight: 500,
                color: colors.darkHover,
              }}
            >
              {cancelText}
            </p>
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            style={{
              padding: "8px 16px",
              borderRadius: 8,
              backgroundColor: colors.error,
              border: "none",
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1,
            }}
          >
            <p
              style={{
                color: colors.light,
                fontWeight: 600,
              }}
            >
              {loading ? "Deleting..." : confirmText}
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
