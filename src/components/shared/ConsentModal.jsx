import { useEffect, useState } from "react";
import { CheckSquare, Square, FileText } from "lucide-react";
import ModalWrapper from "@/components/shared/Modal";
import consentData from "@/features/farmer-registration/data/consentData.json";
import FormActions from "@/features/supplier-registration/vendorProfileCompletion/components/FormActions";

export default function ConsentModal({
  open,
  title = "ZIRAAT SELLER COMPLIANCE & MARKETPLACE AGREEMENT",
  confirmText = "Accept",
  onAgree,
  onClose,
  onStateChange,
  initialChecks = [],
  initialConfirmed = false,
  loading = false,
}) {
  const [confirmed, setConfirmed] = useState(initialConfirmed);

  const [declarationChecks, setDeclarationChecks] = useState(
    initialChecks.length
      ? initialChecks
      : consentData.declarations.map(() => false)
  );

  useEffect(() => {
    if (open) {
      setDeclarationChecks(
        initialChecks.length
          ? initialChecks
          : consentData.declarations.map(() => false)
      );
      setConfirmed(initialConfirmed);
    }
  }, [open, initialChecks, initialConfirmed]);

  useEffect(() => {
    const isValid =
      declarationChecks.every(Boolean) && confirmed;

    onStateChange?.({
      checks: declarationChecks,
      confirmed,
      isValid,
    });
  }, [declarationChecks, confirmed]);

  const toggleDeclaration = (index) => {
    const updated = [...declarationChecks];
    updated[index] = !updated[index];
    setDeclarationChecks(updated);

    if (!updated.every(Boolean)) {
      setConfirmed(false);
    }
  };

  const allDeclarationsChecked = declarationChecks.every(Boolean);

  const handleToggle = () => {
    if (!allDeclarationsChecked) return;
    setConfirmed((prev) => !prev);
  };

  const handleConfirm = () => {
    if (!allDeclarationsChecked || !confirmed) return;
    onAgree();
  };

  const handleClose = () => {
    const isValid =
      declarationChecks.every(Boolean) && confirmed;

    onStateChange?.({
      checks: declarationChecks,
      confirmed,
      isValid,
    });

    onClose();
  };

  return (
    <ModalWrapper open={open} onClose={handleClose}>
      <div className="flex flex-col max-h-[75vh]">

        {/* Header */}
        <div className="sticky top-0 bg-[var(--color-white)] z-10 pb-3">
          <div className="flex justify-center mb-2 pt-1">
            <FileText size={30} className="text-[var(--color-primary)]" />
          </div>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-[1px] bg-[var(--color-gray)]"></div>
            <h2 className="text-xs sm:text-sm font-semibold tracking-wider text-center">
              {title}
            </h2>
            <div className="flex-1 h-[1px] bg-[var(--color-gray)]"></div>
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1 px-2 mt-3">
          <div className="border rounded-xl p-4 text-xs leading-relaxed space-y-4">

            {/* Intro */}
            {consentData.intro.map((item, i) => (
              <p key={i}>{item.text}</p>
            ))}

            {/* Sections */}
            {consentData.sections.map((section, i) => (
              <div key={i}>
                <h4 className="font-semibold mb-1">{section.title}</h4>
                <ul className="list-disc pl-4 space-y-1">
                  {section.points.map((p, j) => (
                    <li key={j}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Declaration Block */}
            <div className="bg-[var(--color-muted)] border rounded-lg p-3">
              <h3 className="text-sm font-semibold text-center mb-3">
                Seller Declaration
              </h3>

              <div className="space-y-3">
                {consentData.declarations.map((item, index) => (
                  <label
                    key={index}
                    className="flex items-start gap-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={declarationChecks[index]}
                      onChange={() => toggleDeclaration(index)}
                      className="mt-1 accent-[var(--color-primary)]"
                    />
                    <span className="text-xs">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Final Agreement */}
            <div className="flex items-start gap-2 mt-4">
              <button
                type="button"
                onClick={handleToggle}
                disabled={!allDeclarationsChecked || loading}
                className="mt-[2px]"
              >
                {confirmed ? (
                  <CheckSquare
                    size={18}
                    className="text-[var(--color-primary)]"
                  />
                ) : (
                  <Square size={18} className="text-[var(--color-overlay)]" />
                )}
              </button>

              <p
                className={`text-xs leading-relaxed ${
                  confirmed
                    ? "text-[var(--color-black)]"
                    : "text-[var(--color-overlay)]"
                }`}
              >
                By clicking <span className="font-semibold">“I AGREE”</span>, I
                confirm that I have read, understood, and agree to be legally
                bound by the ZIRAAT Seller Compliance & Marketplace Agreement.
              </p>
            </div>

            {/* Helper Message */}
            {!allDeclarationsChecked && (
              <p className="text-xs text-[var(--color-error)] text-center mt-2">
                Please accept all declarations to continue.
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-[var(--color-white)] pt-3 border-t">
          <FormActions
            submitLabel={confirmText}
            onSubmit={handleConfirm}
            loading={loading}
            disabled={!confirmed || !allDeclarationsChecked}
          />
        </div>
      </div>
    </ModalWrapper>
  );
}