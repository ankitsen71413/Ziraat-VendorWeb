import { useEffect, useState } from "react";
import { CheckSquare, Square, FileText } from "lucide-react";
import ModalWrapper from "@/components/shared/Modal";

export default function ConsentModal({
  open,
  title = "TERMS OF SERVICE",
  confirmText = "Accept",
  cancelText = "Decline",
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
    if (!confirmed) return;
    onAgree();
  };

  return (
   <ModalWrapper open={open} onClose={onClose}>
      <div className="flex flex-col max-h-[70vh]">

        {/* Sticky Header */}
        <div className="sticky top-0 bg-[var(--color-white)] z-10 pb-3">

          <div className="flex justify-center mb-3 pt-1">
            <FileText
              size={32}
              className="text-[var(--color-primary)]"
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-[1px] bg-gray-200"></div>

            <h2 className="text-sm font-semibold tracking-[2px] text-[var(--color-black)]">
              {title}
            </h2>

            <div className="flex-1 h-[1px] bg-gray-200"></div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-1 mt-3">

          <p className="text-xs text-[var(--color-black)] mb-5 leading-relaxed">
            This summary is provided only for convenience. Please review the
            Terms of Service below in their entirety for important information
            and legal conditions that apply to your use of the platform.
          </p>

          {/* Terms Box */}
<div className="border rounded-lg  p-4 text-left mb-5">

  <h3 className="text-xs font-semibold text-[var(--color-black)] mb-2 tracking-wide">
    YOUR POSTING OF USER CONTENT
  </h3>

  <ul className="list-disc pl-4 space-y-2 text-xs text-[var(--color-black)] leading-relaxed">

    <li>
      "User Content" means content that users have created and posted
      to the platform for others to view and comment on.
    </li>

    <li>
      You represent and warrant that you own the rights to post the
      content you share and that it does not infringe the rights of
      any third party.
    </li>

    <li>
      The platform reserves the right to remove or moderate any content
      that violates these guidelines or applicable laws.
    </li>

    <li>
      By posting content, you grant the platform a non-exclusive,
      worldwide license to display and distribute the content.
    </li>

    <li>
      Users must ensure that all shared information complies with
      privacy policies and does not contain confidential material.
    </li>

    <li>
      Continued use of the platform indicates acceptance of these terms
      and any updates that may occur over time.
    </li>

    <li>
      By posting content, you grant the platform a non-exclusive,
      worldwide license to display and distribute the content.
    </li>

    <li>
      Users must ensure that all shared information complies with
      privacy policies and does not contain confidential material.
    </li>

    <li>
      Continued use of the platform indicates acceptance of these terms
      and any updates that may occur over time.
    </li>
  </ul>
</div>

          {/* Confirmation */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <button
              type="button"
              onClick={handleToggle}
              disabled={loading}
              className="disabled:opacity-50"
            >
              {confirmed ? (
                <CheckSquare size={20} className="text-[var(--color-primary)]" />
              ) : (
                <Square size={20} className="text-[var(--color-overlay)]" />
              )}
            </button>

            <span className="text-xs text-[var(--color-overlay)]">
              I confirm that I have read and agree to these terms
            </span>
          </div>

        </div>

        {/* Sticky Footer */}
     <div className="sticky bottom-0 bg-[var(--color-white)] pt-3 border-t flex justify-center gap-8">

          <button
            onClick={onClose}
            disabled={loading}
            className="
              px-6 py-2
              rounded-md
              border border-[var(--color-gray)]
              text-[var(--color-gray-hover)]
              text-sm
              hover:bg-[var(--color-gray)]
            "
          >
            {cancelText}
          </button>

          <button
            onClick={handleConfirm}
            disabled={!confirmed || loading}
            className="
              px-6 py-2
              rounded-md
              bg-[var(--color-primary)]
             text-[var(--color-white)]
              text-sm
              hover:bg-[var(--color-primary-hover)]
              disabled:opacity-50
            "
          >
            {confirmText}
          </button>

        </div>
      </div>
    </ModalWrapper>
  );
}