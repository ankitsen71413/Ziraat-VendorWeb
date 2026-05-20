import React, { useState } from "react";
import { Bell, X, Send } from "lucide-react";
import Input from "@/components/shared/Input";

const RemindSettlementModal = ({ open, onClose, remaining, onSendReminder }) => {
  const [sent, setSent] = useState(false);

  const remainingAmount = Number(remaining);

  const defaultTitle = "Payment Reminder";
  const defaultMessage = `You have a pending payment of ₹${remainingAmount.toLocaleString(
    "en-IN",
  )} for Order #ORD-2026. Kindly clear the dues at the earliest.`;

  const [title, setTitle] = useState(defaultTitle);
  const [message, setMessage] = useState(defaultMessage);
  const [customAmount, setCustomAmount] = useState(String(remainingAmount));

  React.useEffect(() => {
    const amt = Number(remaining);
    setCustomAmount(String(amt));
    setMessage(
      `You have a pending payment of ₹${amt.toLocaleString("en-IN")} for Order #ORD-2026. Kindly clear the dues at the earliest.`,
    );
  }, [remaining]);

  const handleSend = async () => {
    const finalAmount = Number(customAmount) || remainingAmount;

    await onSendReminder?.({
      notification: {
        title,
        body: message,
      },
      title,
      body: message,
      data: {
        type: "settlement_reminder",
        orderId: "ORD-2026",
        remainingAmount: String(finalAmount),
      },
    });

    setSent(true);
    setTimeout(() => {
      setSent(false);
      onClose();
    }, 1800);
  };

  const handleClose = () => {
    setSent(false);
    onClose();
  };

  if (!open) return null;

  const inputCls = `
    w-full rounded-xl border border-[var(--color-border)]
    bg-[var(--color-muted)] text-[var(--color-black)]
    text-[13px] py-2.5 outline-none
    focus:border-[var(--color-secondary)]
    transition placeholder:text-[var(--color-muted-text)]
  `;

  const labelCls =
    "text-[11px] font-semibold text-[var(--color-muted-text)] uppercase tracking-wider mb-1.5 block";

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
            w-full max-w-md
            bg-[var(--color-white)]
            rounded-[22px] sm:rounded-[24px]
            border border-[var(--color-border)]
            shadow-xl
            max-h-[92vh]
            overflow-hidden flex flex-col
          "
        >
          {/* Scrollable Content */}
          <div className="overflow-y-auto p-4 sm:p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-5 gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-amber-50 flex items-center justify-center shrink-0">
                  <Bell size={18} className="text-amber-600" />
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
                className="w-8 h-8 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-500 transition-colors shrink-0"
              >
                <X size={15} />
              </button>
            </div>

            {/* Pending Amount */}
            <div className="mb-4">
              <label className={labelCls}>Pending Amount (₹)</label>
              <Input
                type="number"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className={inputCls}
                placeholder="Enter pending amount"
              />
            </div>

            {/* Notification Title */}
            <div className="mb-4">
              <label className={labelCls}>Notification Title</label>
              <Input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={inputCls}
                placeholder="Enter notification title"
              />
            </div>

            {/* Message */}
            <div className="mb-5">
              <label className={labelCls}>Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className={`${inputCls} resize-none leading-relaxed min-h-[110px]`}
                placeholder="Enter reminder message"
              />
            </div>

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
                onClick={handleSend}
                disabled={sent}
                className="
                  w-full sm:flex-[2] h-11 rounded-xl
                  bg-[var(--color-secondary)] hover:bg-[var(--color-secondary-hover)]
                  text-white text-sm font-semibold transition
                  flex items-center justify-center gap-2 disabled:opacity-70
                "
              >
                {sent ? (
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