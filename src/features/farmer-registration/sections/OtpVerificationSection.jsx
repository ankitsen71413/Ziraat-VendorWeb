import { useEffect, useRef, useState } from "react";
import { ShieldCheck, Timer } from "lucide-react";
import FormInput from "@/components/shared/custom-inputs/FormInput";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";

export default function OtpVerificationSection({ errors, onResend, setValue }) {
  const OTP_DURATION = 60; // 2 minutes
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
    <div className="flex flex-col items-center py-6">
      {/* Header */}
      {/* <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Security Verification
        </h3>
        <p className="mt-1 text-sm text-gray-600">
          Enter the 6-digit code sent to your mobile number.
        </p>
      </div> */}

      <div className="w-full md:max-w-md lg:max-w-md space-y-4">
        <FormPhoneInput
          name="otp"
          label="Verification Code"
          type="otp"
          placeholder="000000"
          errors={errors?.otp?.message}
          required
        />

        {/* Timer */}
        <p
          className={`text-sm text-center ${
            isExpired ? "text-red-600" : "text-gray-700"
          }`}
        >
          {isExpired ? "OTP has expired" : `Expires in ${formatTime(timeLeft)}`}
        </p>

        {/* Resend Button */}
        <button
          type="button"
          disabled={!isExpired}
          onClick={() => {
            if (!isExpired) return;
            onResend?.();
            setValue("otp", "");
            setTimeLeft(OTP_DURATION);
            startTimer();
          }}
          className={`text-sm underline block mx-auto ${
            isExpired
              ? "text-blue-600 cursor-pointer"
              : "text-gray-400 cursor-not-allowed"
          }`}
        >
          Resend OTP
        </button>
      </div>
    </div>
  );
}
