import { useEffect, useState } from "react";
import { CheckSquare, Square } from "lucide-react";
import ModalWrapper from "@/components/shared/Modal";

export default function ConfirmDeleteModal({
  open,
  title = "Delete Product",
  itemName,
  confirmText = "Yes, Delete this product",
  cancelText = "Cancel",
  onConfirm,
  onClose,
  loading = false,
}) {
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!open) setConfirmed(false);
  }, [open]);

  const handleToggle = () => setConfirmed((prev) => !prev);

  const handleConfirm = () => {
    if (!confirmed) return;
    onConfirm();
  };

  return (
    <ModalWrapper open={open} onClose={onClose} title={title}>
      {/* Danger Alert */}
      <div className="mb-4 rounded-xl py-4">
        {/* Danger Alert - simplified professional */}
        <div className="mb-4 rounded-lg bg-red-50 p-3 flex flex-col gap-2">
          <p className="text-sm font-medium text-[var(--color-error)]">
            This action is{" "}
            <span className="font-semibold">permanent and irreversible</span>.
          </p>

          <p className="text-sm text-[var(--color-error)]">
            Deleting this product will permanently remove the product from your
            vendor profile, all associated data, history, and records, and
            cannot be recovered in the future.
          </p>

          {itemName && (
            <p className="text-sm text-[var(--color-error)]">
              Product: <span className="font-semibold">{itemName}</span>
            </p>
          )}
        </div>

        {itemName && (
          <p className="mt-2 text-sm text-[var(--color-error)]">
            Product:{" "}
            <span className="font-semibold text-[var(--color-error)]">
              {itemName}
            </span>
          </p>
        )}
      </div>

      {/* Confirmation Checkbox styled like UpdateProductForm */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggle}
            disabled={loading}
            className="disabled:opacity-50"
            aria-label="Confirm delete"
          >
            {confirmed ? (
              <CheckSquare size={20} className="text-red-600" />
            ) : (
              <Square size={20} className="text-gray-400" />
            )}
          </button>

          <span className="text-sm text-[var(--color-black)]">
            Confirm Deletion{" "}
            <span
              className={`font-semibold ${confirmed ? "text-red-600" : "text-gray-500"}`}
            >
              {/* ({confirmed ? "Checked" : "Unchecked"}) */}
            </span>
          </span>
        </div>

        <p className="text-xs text-[var(--color-overlay)] pl-7">
          I understand this action is permanent and cannot be undone.
        </p>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 mt-8">
        <button
          onClick={onClose}
          disabled={loading}
          className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          {cancelText}
        </button>

        <button
          onClick={handleConfirm}
          disabled={loading || !confirmed}
          className="px-4 py-2 rounded-lg bg-[var(--color-error)] text-white hover:bg-red-700
                     disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Processing..." : confirmText}
        </button>
      </div>
    </ModalWrapper>
  );
}
