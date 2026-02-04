import { useEffect, useRef, useState } from "react";
import { ShieldCheck, Timer } from "lucide-react";
import FormInput from "@/components/shared/custom-inputs/FormInput";

export default function OtpVerificationSection({ errors, onResend }) {
  const OTP_DURATION = 30; // 2 minutes
  const [timeLeft, setTimeLeft] = useState(OTP_DURATION);
  const timerRef = useRef(null);

  // ⏱ Start / Restart timer
  const startTimer = () => {
    // Clear existing timer if any
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Start timer on mount
  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  const formatTime = (seconds) => {
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const isExpired = timeLeft === 0;


  

  return (
    <div className="flex flex-col items-center justify-center py-8 animate-in zoom-in-95 duration-300">
      {/* Icon */}
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
        style={{
          backgroundColor: "rgba(199, 97, 31, 0.12)",
          color: "var(--color-secondary)",
        }}
      >
        <ShieldCheck size={32} />
      </div>

      {/* Header */}
      <div className="text-center max-w-sm mb-10">
        <h3
          className="text-xl font-bold"
          style={{ color: "var(--color-black)" }}
        >
          Security Verification
        </h3>
        <p
          className="mt-2 text-sm"
          style={{ color: "var(--color-black)" }}
        >
          We've sent a 6-digit code to your mobile number.
        </p>
      </div>

      {/* OTP Input */}
      <div className="w-full max-w-xs space-y-6">
        <FormInput
          name="otp"
          label="Verification Code"
          type="text"
          placeholder="000000"
          className="text-center text-2xl tracking-widest"
          errors={errors?.otp?.message}
        />

        {/* Timer + Resend */}
        <div className="flex flex-col items-center gap-4">
          {/* Timer */}
          <div
            className="flex items-center gap-2 text-sm font-medium px-4 py-1.5 rounded-full"
            style={{
              backgroundColor: isExpired
                ? "rgba(244, 67, 54, 0.12)"
                : "rgba(199, 97, 31, 0.12)",
              color: isExpired
                ? "var(--color-error)"
                : "var(--color-secondary)",
            }}
          >
            <Timer size={14} />
            {isExpired
              ? "OTP expired"
              : `Expires in ${formatTime(timeLeft)}`}
          </div>

          {/* Resend Button */}
          <button
            type="button"
            disabled={!isExpired}
            onClick={() => {
              if (!isExpired) return;

              onResend?.();

              // 🔥 Reset & restart timer
              setTimeLeft(OTP_DURATION);
              startTimer();
            }}
            className="text-sm font-semibold underline underline-offset-4 transition-colors"
            style={{
              color: !isExpired
                ? "var(--color-gray)"
                : "var(--color-primary)",
              cursor: !isExpired ? "not-allowed" : "pointer",
              opacity: !isExpired ? 0.6 : 1,
            }}
          >
            Didn’t get the code? Resend OTP
          </button>
        </div>
      </div>
    </div>
  );
}
