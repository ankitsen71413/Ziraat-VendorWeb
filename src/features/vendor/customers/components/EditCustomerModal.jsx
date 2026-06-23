// EditCustomerModal.jsx

import { User2Icon, X } from "lucide-react";
import { useState, useEffect } from "react";
import FormNumberInput from "@/components/shared/custom-inputs/FormPhoneInput";
import { useFormContext } from "react-hook-form";

const EditCustomerModal = ({
  showEdit,
  setShowEdit,
  form, // contains { id, credit, isLinked, ... } from mapped customer
  handleSave,
  isUpdatingCustomer,
}) => {
  const { setValue, getValues } = useFormContext();

  const [allowCredit, setAllowCredit] = useState("no");

  useEffect(() => {
    if (showEdit) {
      setAllowCredit(form.isLinked ? "yes" : "no");
      setValue("editMaxCreditAmount", form.credit ? String(form.credit) : "");
    }
  }, [showEdit, form, setValue]);

  // Lock body scroll while open
  useEffect(() => {
    if (showEdit) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showEdit]);

  // Close on Escape key
  useEffect(() => {
    if (!showEdit) return;
    const handler = (e) => {
      if (e.key === "Escape") setShowEdit(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [showEdit, setShowEdit]);

  const handleSubmit = () => {
    const maxCreditAmount = getValues("editMaxCreditAmount");

    if (
      allowCredit === "yes" &&
      (!maxCreditAmount || Number(maxCreditAmount) <= 0)
    ) {
      return;
    }

    handleSave({
      allowCredit: allowCredit === "yes",
      maxCreditAmount: allowCredit === "yes" ? Number(maxCreditAmount) : 0,
    });
  };

  if (!showEdit) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 pb-20"
      style={{ background: "rgba(0,0,0,0.45)" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) setShowEdit(false);
      }}
    >
      <div
        className="relative flex flex-col bg-[var(--color-white)] rounded-2xl shadow-2xl w-full max-w-lg"
        style={{ maxHeight: "90vh" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Fixed Header ── */}
        <div className="shrink-0 flex items-center justify-between px-6 py-5 border-b border-[var(--color-border)] rounded-t-2xl bg-[var(--color-white)]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[var(--color-secondary)] text-white flex items-center justify-center shadow-sm">
              <User2Icon size={22} strokeWidth={2.2} />
            </div>
            <div>
              <h3 className="text-[20px] font-bold text-[var(--color-black)]">
                Edit Customer
              </h3>
              <p className="text-[13px] text-[var(--color-muted-text)] mt-0.5">
                Update credit settings for this customer
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowEdit(false)}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[var(--color-muted)] transition-colors shrink-0"
          >
            <X size={18} className="text-[var(--color-muted-text)]" />
          </button>
        </div>

        {/* ── Scrollable Body ── */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-6 py-5 space-y-4">
          {/* Read-only info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "Customer ID", value: form?.id },
              { label: "Name", value: form?.name },
              { label: "Email", value: form?.email },
              { label: "Mobile", value: form?.mobile },
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-muted)] p-4"
              >
                <label className="text-[11px] uppercase tracking-wide font-semibold text-[var(--color-muted-text)]">
                  {item.label}
                </label>
                <p className="text-[14px] font-semibold text-[var(--color-black)] mt-2 break-words">
                  {item.value || "—"}
                </p>
              </div>
            ))}
          </div>

          {/* Allow Credit toggle */}
          <div className="rounded-2xl border border-[var(--color-border)] p-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h4 className="text-[14px] font-semibold text-[var(--color-black)]">
                  Allow Credit
                </h4>
                <p className="text-[12px] text-[var(--color-muted-text)] mt-1">
                  Enable customer credit access
                </p>
              </div>

              <div className="flex items-center gap-3">
                {["yes", "no"].map((value) => (
                  <label
                    key={value}
                    className={`
                      flex items-center gap-2
                      px-4 py-2 rounded-xl
                      border cursor-pointer transition
                      ${
                        allowCredit === value
                          ? "border-[var(--color-secondary)] bg-[var(--color-muted)]"
                          : "border-[var(--color-border)]"
                      }
                    `}
                  >
                    <input
                      type="radio"
                      checked={allowCredit === value}
                      onChange={() => setAllowCredit(value)}
                      className="accent-[var(--color-secondary)]"
                    />
                    <span className="text-sm font-medium capitalize">
                      {value}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Max Credit Amount — only when yes */}
            {allowCredit === "yes" && (
              <div className="mt-4">
                <FormNumberInput
                  name="editMaxCreditAmount"
                  label="Maximum Credit Amount"
                  type="number"
                  placeholder="Enter credit amount"
                />
              </div>
            )}
          </div>
        </div>

        {/* ── Fixed Footer ── */}
        <div className="shrink-0 flex justify-end gap-3 px-6 py-4 border-t border-[var(--color-border)] rounded-b-2xl bg-[var(--color-white)]">
          <button
            type="button"
            onClick={() => setShowEdit(false)}
            className="h-11 px-5 rounded-xl border border-[var(--color-border)] text-[var(--color-black)] hover:bg-[var(--color-muted)] transition-all font-medium"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={isUpdatingCustomer}
            className="h-11 px-6 rounded-xl bg-[var(--color-secondary)] text-white hover:opacity-90 shadow-sm hover:shadow-md transition-all font-medium disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isUpdatingCustomer ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditCustomerModal;
