import React, { useState, useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import FormNumberInput from "@/components/shared/custom-inputs/FormPhoneInput";
import Modal from "@/components/shared/Modal";
import SingleSelectDropdown from "@/components/shared/form/inputs/SearchableDropdown";
import FormDatePicker from "@/components/shared/custom-inputs/FormDateInput";
import FormTextArea from "@/components/shared/custom-inputs/FormTextArea";

const PAYMENT_METHODS = [
  { label: "Cash", value: "Cash" },
  { label: "UPI", value: "UPI" },
  { label: "Bank Transfer", value: "Bank Transfer" },
  { label: "Card", value: "Card" },
  { label: "Cheque", value: "Cheque" },
];

const fmt = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

const addTwoMonths = (dateStr) => {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  d.setMonth(d.getMonth() + 2);
  return d.toISOString().split("T")[0];
};

const today = new Date().toISOString().split("T")[0];

const RecordSettlementModal = ({ open, onClose, onSubmit, remaining }) => {
  const methods = useForm({
    defaultValues: {
      amount: "",
      method: "Cash",
      transactionId: "",
      date: today,
      reminderDate: addTwoMonths(today),
      note: "",
    },
  });

  const { watch, setValue, getValues, reset } = methods;

  const form = watch();
  const [error, setError] = useState("");

  // Auto-update reminderDate whenever date changes
  useEffect(() => {
    if (form.date) {
      setValue("reminderDate", addTwoMonths(form.date));
    }
  }, [form.date]);

  const handleAdd = () => {
    const v = getValues();
    const amt = parseFloat(v.amount);

    if (!amt || amt <= 0) {
      return setError("Enter a valid amount.");
    }

    if (amt > remaining) {
      return setError(`Amount exceeds remaining balance of ${fmt(remaining)}.`);
    }

    setError("");

    onSubmit({
      amount: amt,
      method: v.method,
      transactionId: v.transactionId,
      date: v.date,
      reminderDate: v.reminderDate,
      note: v.note,
    });

    reset({
      amount: "",
      method: "Cash",
      transactionId: "",
      date: today,
      reminderDate: addTwoMonths(today),
      note: "",
    });

    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Record Settlement">
      <FormProvider {...methods}>
        <div
          className="space-y-4"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          {/* Remaining */}
          <div className="rounded-2xl bg-[var(--color-muted)] border border-[var(--color-border)] px-4 py-3">
            <p className="text-xs text-[var(--color-muted-text)]">
              Remaining amount
            </p>
            <p className="text-lg font-semibold text-[var(--color-black)] mt-1">
              {fmt(remaining)}
            </p>
          </div>

          {/* Amount + Method */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormNumberInput
              name="amount"
              label="Amount"
              type="price"
              required
              errors={null}
              placeholder="0.00"
            />

            <SingleSelectDropdown
              name="method"
              label="Payment Method"
              options={PAYMENT_METHODS}
              placeholder="Select method"
            />
          </div>

          {/* Transaction ID */}
          {form.method !== "Cash" && (
            <div className="rounded-xl bg-[var(--color-muted)] border border-[var(--color-border)] p-3">
              <FormNumberInput
                name="transactionId"
                label="Transaction ID"
                type="text"
                required={true}
                errors={null}
                placeholder="e.g. UPI123456789"
              />
            </div>
          )}

          {/* Date + Reminder Date */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormDatePicker name="date" label="Date" required errors={null} />
            <FormDatePicker
              name="reminderDate"
              label="Settlement Reminder Date"
              required
              errors={null}
            />
          </div>

          {/* Note */}
          <FormTextArea
            name="note"
            label="Note"
            required={false}
            errors={null}
            register={() => ({})}
            placeholder="Optional"
          />

          {/* Error */}
          {error && (
            <p className="text-xs text-[var(--color-error)]">{error}</p>
          )}

          {/* Footer */}
          <div className="flex gap-3 pt-3">
            <button
              onClick={onClose}
              className="
                flex-1 h-11 rounded-xl
                border border-[var(--color-border)]
                bg-[var(--color-white)]
                hover:bg-[var(--color-muted)]
                text-[var(--color-black)]
                text-sm font-semibold
                transition
              "
            >
              Cancel
            </button>

            <button
              onClick={handleAdd}
              className="
                flex-[2] h-11 rounded-xl
                bg-[var(--color-secondary)]
                hover:bg-[var(--color-secondary-hover)]
                text-[var(--color-white)]
                text-sm font-semibold
                transition
              "
            >
              Record Settlement
            </button>
          </div>
        </div>
      </FormProvider>
    </Modal>
  );
};

export default RecordSettlementModal;
