import { useEffect, useState } from "react";
import {
  CheckSquare,
  Square,
  ShieldCheck,
  Database,
  Settings,
  Trash2,
  FileText,
} from "lucide-react";
import ModalWrapper from "@/components/shared/Modal";

export default function ConsentModal({
  open,
  title = "User Consent Policy",
  confirmText = "I Agree",
  cancelText = "Cancel",
  onAgree,
  onClose,
  loading = false,
}) {
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!open) setConfirmed(false);
  }, [open]);

  const handleToggle = () => setConfirmed((prev) => !prev);

  const handleConfirm = () => {
    console.log("confirmed");

    // if (!confirmed) return;
    // if (loading) return;
    onAgree?.();
  };

  return (
    <ModalWrapper open={open} onClose={onClose} title={title}>
      {/* Policy Intro */}
      <div className="mb-4 rounded-lg bg-blue-50 p-3 flex gap-3">
        <FileText size={18} className="text-[var(--color-primary)] mt-0.5" />

        <p className="text-sm text-gray-700">
          By continuing, you agree to the following terms regarding the use and
          storage of your personal information.
        </p>
      </div>

      {/* Policy Points */}
      <div className="space-y-3 mb-5">
        <div className="flex gap-2 items-start text-sm text-gray-700">
          <ShieldCheck
            size={18}
            className="text-[var(--color-primary)] mt-[2px]"
          />
          <span>
            Your personal information such as name, phone number and email will
            be stored securely.
          </span>
        </div>

        <div className="flex gap-2 items-start text-sm text-gray-700">
          <Settings
            size={18}
            className="text-[var(--color-primary)] mt-[2px]"
          />
          <span>
            Your data may be used for account verification and service
            improvements.
          </span>
        </div>

        <div className="flex gap-2 items-start text-sm text-gray-700">
          <Database
            size={18}
            className="text-[var(--color-primary)] mt-[2px]"
          />
          <span>
            Your information will not be shared with third parties without your
            permission.
          </span>
        </div>

        <div className="flex gap-2 items-start text-sm text-gray-700">
          <Trash2 size={18} className="text-[var(--color-primary)] mt-[2px]" />
          <span>
            You may request deletion of your account and personal data at any
            time.
          </span>
        </div>
      </div>

      {/* Confirmation Checkbox */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggle}
            disabled={loading}
            className="disabled:opacity-50"
          >
            {confirmed ? (
              <CheckSquare size={20} className="text-green-600" />
            ) : (
              <Square size={20} className="text-gray-400" />
            )}
          </button>

          <span className="text-sm text-[var(--color-black)]">
            I confirm that I have read and understood the consent policy
          </span>
        </div>

        <p className="text-xs text-[var(--color-overlay)] pl-7">
          You must confirm this before continuing.
        </p>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 mt-8">
        <button
          onClick={onClose}
          disabled={loading}
          className="px-4 py-2 rounded-lg border border-[var(--color-secondary)] text-[var(--color-secondary)]
             hover:bg-[var(--color-secondary)] hover:text-white
             disabled:opacity-50"
        >
          {cancelText}
        </button>

        <button
          onClick={handleConfirm}
          disabled={loading || !confirmed}
          className="px-4 py-2 rounded-lg bg-[var(--color-primary)] text-white
                     hover:bg-[var(--color-primary-hover)]
                     disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Processing..." : confirmText}
        </button>
      </div>
    </ModalWrapper>
  );
}
