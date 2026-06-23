import React, { useState, useEffect } from "react";
import { FormProvider } from "react-hook-form";

import FormNumberInput from "@/components/shared/custom-inputs/FormPhoneInput";
import Modal from "@/components/shared/Modal";
import SingleSelectDropdown from "@/components/shared/form/inputs/SearchableDropdown";
import FormDatePicker from "@/components/shared/custom-inputs/FormDateInput";
import FormTextArea from "@/components/shared/custom-inputs/FormTextArea";
import { recordSettlementSchema } from "../../schema/recordSettlementSchems";
import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";
import { Wallet } from "lucide-react";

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
  const [error, setError] = useState("");

  const methods = useZodForm(recordSettlementSchema, {
    defaultValues: {
      amount: "",
      method: "Cash",
      transactionId: "",
      date: today,
      reminderDate: addTwoMonths(today),
      note: "",
    },
  });

  const {
    watch,
    setValue,
    reset,
    handleSubmit,
    formState: { errors },
  } = methods;

  const form = watch();

  useEffect(() => {
    if (form.date) {
      setValue("reminderDate", addTwoMonths(form.date));
    }
  }, [form.date, setValue]);

  const handleAdd = async (data) => {
    const amt = Number(data.amount);

    if (amt > remaining) {
      setError(`Amount exceeds remaining balance of ${fmt(remaining)}.`);
      return;
    }

    setError("");

    onSubmit({
      amount: amt,
      method: data.method,
      transactionId: data.transactionId,
      date: data.date,
      reminderDate: data.reminderDate,
      note: data.note,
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
    <Modal
      open={open}
      onClose={onClose}
      title={
        <div className="flex items-center gap-3">
          <div
            className="
              w-10 h-10 rounded-xl
              bg-[var(--color-secondary)]
              text-white
              flex items-center justify-center
              shrink-0
            "
          >
            <Wallet size={18} />
          </div>

          <div>
            <h3 className="text-[18px] font-semibold text-[var(--color-black)]">
              Record Settlement
            </h3>
            <p className="text-[12px] text-[var(--color-muted-text)]">
              Record customer settlement details
            </p>
          </div>
        </div>
      }
    >
      <FormProvider {...methods}>
        <div
          className="space-y-4"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          {/* Remaining Amount */}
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
              placeholder="0.00"
              errors={errors?.amount?.message}
            />

            <div>
              <SingleSelectDropdown
                name="method"
                label="Payment Method"
                options={PAYMENT_METHODS}
                placeholder="Select method"
              />
              {errors?.method && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.method.message}
                </p>
              )}
            </div>
          </div>

          {error && (
            <p className="text-xs text-[var(--color-error)]">{error}</p>
          )}

          {/* Transaction ID */}
          {form.method !== "Cash" && (
            <div className="rounded-xl bg-[var(--color-muted)] border border-[var(--color-border)] p-3">
              <FormNumberInput
                name="transactionId"
                label="Transaction ID"
                type="text"
                placeholder="e.g. UPI123456789"
                errors={errors?.transactionId?.message}
              />
            </div>
          )}

          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormDatePicker
              name="date"
              label="Date"
              required
              errors={errors?.date?.message}
            />
            <FormDatePicker
              name="reminderDate"
              label="Settlement Reminder Date"
              required
              errors={errors?.reminderDate?.message}
            />
          </div>

          {/* Note — no `register` prop; FormProvider handles registration */}
          <FormTextArea
            name="note"
            label="Note"
            required={false}
            errors={errors?.note?.message}
            placeholder="Optional"
          />

          {/* Footer */}
          <div className="flex gap-3 pt-3">
            <button
              type="button"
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
              type="button"
              onClick={handleSubmit(handleAdd)}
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
