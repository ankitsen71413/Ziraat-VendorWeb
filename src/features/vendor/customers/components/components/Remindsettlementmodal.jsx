import React, { useState, useRef, useEffect } from "react";
import { Bell, X, Send } from "lucide-react";
import { FormProvider } from "react-hook-form";
import { toast } from "react-toastify";
import { CircularProgress } from "@mui/material";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";
import FormInput from "@/components/shared/custom-inputs/FormInput";
import FormTextArea from "@/components/shared/custom-inputs/FormTextArea";
import { remindSettlementSchema } from "../../schema/remindSettlementSchems";

const RemindSettlementModal = ({
  open,
  onClose,
  remaining,
  onSendReminder,
}) => {
  const [sent, setSent] = useState(false);
  const [isPending, setIsPending] = useState(false);

  // ── Keep the timer + latest onClose in refs so a re-render/remount
  //    can't silently lose the pending close ──
  const closeTimerRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    // Cleanup any pending timer if the component unmounts
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const remainingAmount = Number(remaining);

  const defaultTitle = "Payment Reminder";

  const methods = useZodForm(remindSettlementSchema, {
    defaultValues: {
      pendingAmount: String(remainingAmount),
      title: defaultTitle,
      message: "",
    },
  });

  const {
    handleSubmit,
    formState: { errors },
    reset,
  } = methods;

  React.useEffect(() => {
    const amt = Number(remaining);
    reset({
      pendingAmount: String(amt),
      title: defaultTitle,
      message: "",
    });
  }, [remaining]);

  const onSubmit = async (data) => {
    try {
      setIsPending(true);

      const finalAmount = Number(data.pendingAmount) || remainingAmount;

      const result = await onSendReminder?.({
        notification: {
          title: data.title,
          body: data.message,
        },
        title: data.title,
        body: data.message,
        data: {
          remainingAmount: String(finalAmount),
        },
      });

      console.log("[RemindSettlementModal] onSendReminder result:", result);

      if (!result?.success) {
        // Parent already showed the specific failure toast. Don't toast again.
        return;
      }

      // Parent already toasted "Reminder sent successfully" —
      // this just drives the modal's UI state (checkmark + auto-close).
      setSent(true);

      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }

      closeTimerRef.current = setTimeout(() => {
        console.log("[RemindSettlementModal] timer fired, closing");
        setSent(false);
        onCloseRef.current?.();
      }, 1800);
    } catch (error) {
      const backendError =
        error?.response?.data?.[0]?.description ||
        error?.response?.data?.message ||
        "Something went wrong";
      toast.error(backendError);
    } finally {
      setIsPending(false);
    }
  };

  const handleClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    setSent(false);
    onClose();
  };

  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-black/40 z-40 transition-opacity duration-200"
      />

      {/* Modal Wrapper */}
      <div
        style={{ fontFamily: "'Poppins', sans-serif" }}
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
      >
        <div
          className="
    w-full max-w-lg
    bg-[var(--color-white)]
    rounded-[30px]
    border border-[var(--color-border)]
    shadow-[0_25px_80px_rgba(0,0,0,0.15)]
    backdrop-blur-xl
    max-h-[90vh]
    overflow-hidden
    flex flex-col
    animate-[fadeIn_0.25s_ease]
  "
        >
          {/* Scrollable Content */}
          <div className="overflow-y-auto p-4 sm:p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-5 gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center shrink-0">
                  <Bell size={18} className="text-[var(--color-secondary)]" />
                </div>
                <div className="min-w-0">
                  <p className="text-[14px] sm:text-[15px] font-semibold text-[var(--color-black)]">
                    Remind Settlement
                  </p>
                  <p className="text-[11px] sm:text-xs text-[var(--color-muted-text)] mt-0.5 leading-relaxed">
                    Customize and send a payment reminder
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="w-8 h-8 flex items-center justify-center rounded-xl transition-colors shrink-0"
              >
                <X size={15} />
              </button>
            </div>

            {/* Form */}
            <FormProvider {...methods}>
              {/* Pending Amount */}
              <div className="mb-4">
                <FormPhoneInput
                  name="pendingAmount"
                  required
                  label="Pending Amount (₹)"
                  type="price"
                  errors={errors.pendingAmount?.message}
                />
              </div>

              {/* Notification Title */}
              <div className="mb-4">
                <FormInput
                  name="title"
                  label="Notification Title"
                  type="text"
                  errors={errors.title?.message}
                />
              </div>

              {/* Message */}
              <div className="mb-5">
                <FormTextArea
                  name="message"
                  label="Message"
                  rows={4}
                  register={methods.register}
                  errors={errors.message?.message}
                  required={false}
                />
              </div>
            </FormProvider>

            {/* Footer */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleClose}
                className="
                  w-full sm:flex-1 h-11 rounded-xl
                  border border-[var(--color-border)]
                  bg-[var(--color-white)] hover:bg-[var(--color-muted)]
                  text-[var(--color-black)] text-sm font-semibold transition
                "
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={isPending || sent}
                onClick={handleSubmit(onSubmit)}
                className="
                  w-full sm:flex-[2] h-11 rounded-xl
                  bg-[var(--color-secondary)] hover:bg-[var(--color-secondary-hover)]
                  text-[var(--color-white)] text-sm font-semibold transition
                  flex items-center justify-center gap-2 disabled:opacity-70
                "
              >
                {isPending ? (
                  <CircularProgress
                    size={20}
                    sx={{ color: "var(--color-white)" }}
                  />
                ) : sent ? (
                  <>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span className="truncate">Reminder Sent!</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>Send Reminder</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RemindSettlementModal;
