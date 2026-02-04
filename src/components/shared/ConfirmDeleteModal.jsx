import { useState } from "react";
import Modal from "@/components/shared/Modal";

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

  const handleConfirm = () => {
    if (!confirmed) return;
    onConfirm();
  };

  return (
    <Modal open={open} onClose={onClose} title={title}>
      {/* Danger Alert */}
      <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4">
        <p className="text-sm text-[var(--color-error)] font-medium">
          This action is{" "}
          <span className="font-bold">permanent and irreversible.</span>
        </p>
        <p className="mt-1 text-sm text-[var(--color-error)]">
          Deleting this product will permanently remove:
        </p>
        <ul className="mt-2 list-disc pl-5 text-sm text-[var(--color-error)] space-y-1">
          <li>The product from your vendor profile</li>
          <li>All associated data, history, and records</li>
          <li>Any future recovery options</li>
        </ul>

        {itemName && (
          <p className="mt-2 text-sm text-[var(--color-error)]">
            Product:{" "}
            <span className="font-semibold text-[var(--color-error)]">
              {itemName}
            </span>
          </p>
        )}
      </div>

      {/* Confirmation Checkbox */}
      <div className="flex items-start gap-3 mt-4">
        <input
          type="checkbox"
          id="confirm-delete"
          checked={confirmed}
          onChange={(e) => setConfirmed(e.target.checked)}
          disabled={loading}
          className="mt-1 h-4 w-4 rounded border-gray-300 text-red-600 focus:ring-red-500"
        />
        <label
          htmlFor="confirm-delete"
          className="text-sm text-[var(--color-black)] leading-relaxed cursor-pointer"
        >
          I understand that this action will permanently delete the product and
          all its associated data, and I accept full responsibility for this
          irreversible change.
        </label>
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
          className="px-4 py-2 rounded-lg bg-[var(--color-error)] text-white hover:bg-[var(--color-error)]
                     disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Processing..." : confirmText}
        </button>
      </div>
    </Modal>
  );
}
