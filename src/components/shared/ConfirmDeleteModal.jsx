import Modal from "@/components/shared/Modal";

export default function ConfirmDeleteModal({
  open,
  title = "Unassign Product",
  description = "Are you sure you want to unassign this product from your vendor profile?",
  itemName,
  confirmText = "Unassign",
  cancelText = "Cancel",
  onConfirm,
  onClose,
  loading = false,
}) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="text-sm text-gray-600">
        {description}{" "}
        {itemName && (
          <span className="font-semibold text-gray-800">{itemName}</span>
        )}
      </p>

      <p className="mt-2 text-xs text-gray-500">
        This action will remove the product from your profile but will not
        delete it permanently.
      </p>

      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={onClose}
          disabled={loading}
          className="px-4 py-2 rounded-lg border disabled:opacity-50"
        >
          {cancelText}
        </button>

        <button
          onClick={onConfirm}
          disabled={loading}
          className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
        >
          {loading ? "Unassigning..." : confirmText}
        </button>
      </div>
    </Modal>
  );
}
