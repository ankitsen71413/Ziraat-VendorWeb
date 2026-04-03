import { useEffect, useState } from "react";
import { CheckSquare, Square, FileText } from "lucide-react";
import ModalWrapper from "@/components/shared/Modal";
import consentData from "@/features/farmer-registration/data/consentdata.json";
import FormActions from "@/features/supplier-registration/vendorProfileCompletion/components/FormActions";

export default function ConsentModal({
  open,
  title = "ZIRAAT SELLER COMPLIANCE & MARKETPLACE AGREEMENT",
  confirmText = "Accept",
  
  onAgree,
  onClose,
  loading = false,
}) {
  const [confirmed, setConfirmed] = useState(false);

  const [declarationChecks, setDeclarationChecks] = useState(
    consentData.declarations.map(() => false)
  );

  useEffect(() => {
    if (!open) {
      setConfirmed(false);
      setDeclarationChecks(consentData.declarations.map(() => false));
    }
  }, [open]);

  const toggleDeclaration = (index) => {
    const updated = [...declarationChecks];
    updated[index] = !updated[index];
    setDeclarationChecks(updated);
  };

  const allDeclarationsChecked = declarationChecks.every(Boolean);

  const handleToggle = () => {
    if (!allDeclarationsChecked) return;
    setConfirmed((prev) => !prev);
  };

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
            <FileText size={32} className="text-[var(--color-primary)]" />
          </div>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-[1px] bg-[var(--color-gray)]"></div>

            <h2 className="text-sm font-semibold tracking-[2px] text-[var(--color-black)]">
              {title}
            </h2>

            <div className="flex-1 h-[1px] bg-[var(--color-gray)]"></div>
          </div>

        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1 px-1 mt-3">

          <div className="border rounded-lg p-4 text-left mb-5 text-xs text-[var(--color-black)] leading-relaxed space-y-3">

            {/* Intro */}
            {consentData.intro.map((item, index) => (
              <p key={index}>{item.text}</p>
            ))}

            {/* Sections */}
            {consentData.sections.map((section, index) => (
              <div key={index}>
                <h4 className="font-semibold mt-2">{section.title}</h4>

                <ul className="list-disc pl-4 space-y-1">
                  {section.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Seller Declarations */}
            <div className="rounded-lg p-4 mb-5">

              <h3 className="text-sm font-semibold text-[var(--color-black)] mb-3 text-center">
                SELLER DECLARATION
              </h3>

              <p className="text-xs text-[var(--color-overlay)] mb-4 text-center">
                Before activating the Seller account, please confirm the following declarations:
              </p>

              <div className="space-y-3">

                {consentData.declarations.map((item, index) => (

                  <label key={index} className="flex items-start gap-2 cursor-pointer">

                    <input
                      type="checkbox"
                      checked={declarationChecks[index]}
                      onChange={() => toggleDeclaration(index)}
                      className="mt-1 accent-[var(--color-primary)]"
                    />

                    <span className="text-xs text-[var(--color-black)]">
                      {item}
                    </span>

                  </label>

                ))}

              </div>

            </div>

            {/* Final Agreement Checkbox */}
            <div className="flex items-start justify-center gap-2 mt-4">

              <button
                type="button"
                onClick={handleToggle}
                disabled={!allDeclarationsChecked || loading}
                className="shrink-0 mt-[2px] disabled:opacity-50"
              >

                {confirmed ? (
                  <CheckSquare
                    size={18}
                    className="text-[var(--color-primary)]"
                  />
                ) : (
                  <Square
                    size={18}
                    className="text-[var(--color-overlay)]"
                  />
                )}

              </button>

              <p className="text-xs text-[var(--color-overlay)] leading-relaxed">

                By clicking <span className="font-semibold">“I AGREE”</span>, I accept and agree
                to be legally bound by the ZIRAAT Seller Compliance & Marketplace Agreement.

              </p>

            </div>

            {!allDeclarationsChecked && (
              <p className="text-xs text-[var(--color-overlay)] text-center mt-2">
                Please confirm all declarations before accepting the agreement.
              </p>
            )}

          </div>

        </div>

        {/* Sticky Footer */}
       <div className="sticky bottom-0 bg-[var(--color-white)] pt-3 border-t">

  <FormActions
   
    submitLabel={confirmText}
  
    onSubmit={handleConfirm}
    loading={loading}
    disabled={!confirmed}
  />

</div>

        </div>

      
    </ModalWrapper>
  );
}