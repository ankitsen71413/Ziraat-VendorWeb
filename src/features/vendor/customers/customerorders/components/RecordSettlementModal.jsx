import React, { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import FormNumberInput from "@/components/shared/custom-inputs/FormPhoneInput";
import Modal from "@/components/shared/Modal";

const PAYMENT_METHODS = [
  "Cash",
  "UPI",
  "Bank Transfer",
  "Card",
  "Cheque",
];

const fmt = (n) =>
  `₹${Number(n).toLocaleString("en-IN")}`;

const RecordSettlementModal = ({
  open,
  onClose,
  onSubmit,
  remaining,
}) => {
  const methods = useForm({
    defaultValues: {
      amount: "",
      method: "Cash",
      transactionId: "",
      date: new Date()
        .toISOString()
        .split("T")[0],
      note: "",
    },
  });

  const {
    watch,
    setValue,
    getValues,
    reset,
  } = methods;

  const form = watch();
  const [error, setError] = useState("");

  const handleAdd = () => {
    const v = getValues();
    const amt = parseFloat(v.amount);

    if (!amt || amt <= 0) {
      return setError(
        "Enter a valid amount."
      );
    }

    if (amt > remaining) {
      return setError(
        `Amount exceeds remaining balance of ${fmt(
          remaining
        )}.`
      );
    }

    setError("");

    onSubmit({
      amount: amt,
      method: v.method,
      transactionId: v.transactionId,
      date: v.date,
      note: v.note,
    });

    reset({
      amount: "",
      method: "Cash",
      transactionId: "",
      date: new Date()
        .toISOString()
        .split("T")[0],
      note: "",
    });

    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Record Settlement"
    >
      <FormProvider {...methods}>
        <div
          className="space-y-4"
          style={{
            fontFamily:
              "'Poppins', sans-serif",
          }}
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

            <div>
              <label className="text-xs font-semibold text-[var(--color-black)] mb-1.5 block">
                Payment Method
              </label>

              <select
                value={form.method}
                onChange={(e) =>
                  setValue(
                    "method",
                    e.target.value
                  )
                }
                className="
                  w-full h-[52px]
                  border border-[var(--color-border)]
                  rounded-xl
                  px-3 text-sm
                  outline-none
                  bg-[var(--color-white)]
                  text-[var(--color-black)]
                  focus:ring-2
                  focus:ring-[var(--color-secondary)]
                "
              >
                {PAYMENT_METHODS.map(
                  (m) => (
                    <option key={m}>
                      {m}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>

          {/* Transaction ID */}
          {form.method !== "Cash" && (
            <div className="rounded-xl bg-[var(--color-muted)] border border-[var(--color-border)] p-3">
              <FormNumberInput
                name="transactionId"
                label="Transaction ID"
                type="text"
                required={false}
                errors={null}
                placeholder="e.g. UPI123456789"
              />
            </div>
          )}

          {/* Date + Note */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormNumberInput
              name="date"
              label="Date"
              type="text"
              required
              errors={null}
            />

            <FormNumberInput
              name="note"
              label="Note"
              type="text"
              required={false}
              errors={null}
              placeholder="Optional"
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-xs text-[var(--color-error)]">
              {error}
            </p>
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
                text-white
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