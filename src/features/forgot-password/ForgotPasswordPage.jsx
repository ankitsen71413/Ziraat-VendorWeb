import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FormProvider } from "react-hook-form";
import { ShieldCheck } from "lucide-react";

import ContentWrapper from "@/components/shared/ContentWrapper";
import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";

import {
  forgotPasswordSchema,
  verifyOtpSchema,
} from "./schemas/forgotPasswordSchema";

import ForgotPasswordStep from "./steps/ForgotPasswordStep";
import VerifyOtpStep from "./steps/VerifyOtpStep";

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  const methods = useZodForm(
    step === 0 ? forgotPasswordSchema : verifyOtpSchema,
  );

  const {
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = methods;

  const otp = watch("otp") || "";
  const inputsRef = useRef([]);

  const [timeLeft, setTimeLeft] = useState(60);
  const [expired, setExpired] = useState(false);

  /* TIMER */

  useEffect(() => {
    if (step !== 1) return;

    if (timeLeft === 0) {
      setExpired(true);
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, step]);

  const formatTime = () => {
    const seconds = timeLeft % 60;
    return `0:${seconds.toString().padStart(2, "0")}`;
  };

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const otpArray = otp.split("");
    otpArray[index] = value;

    const newOtp = otpArray.join("");
    setValue("otp", newOtp);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  /* RESEND */

  const handleResend = () => {
    toast.success("OTP resent successfully");
    setTimeLeft(60);
    setExpired(false);
    setValue("otp", "");
  };

  /* SUBMIT */

  const onSubmit = (data) => {
    if (step === 0) {
      console.log(data);
      toast.success("OTP sent to your phone");
      setStep(1);
    } else {
      console.log(data);
      toast.success("OTP verified");
      navigate("/reset-password");
    }
  };

  return (
    <ContentWrapper>
      <div className="fixed inset-0 flex items-center justify-center bg-[var(--color-white)] px-4">
        <div className="w-full max-w-md px-6 py-10 sm:px-8">
          <div className="flex justify-center mb-6">
            <img src="/assets/images/ziraat.jpeg" className="w-24" />
          </div>

          <FormProvider {...methods}>
            {step === 0 && (
              <ForgotPasswordStep
                errors={errors}
                isSubmitting={isSubmitting}
                onSubmit={handleSubmit(onSubmit)}
              />
            )}

            {step === 1 && (
              <VerifyOtpStep
                errors={errors}
                otp={otp}
                inputsRef={inputsRef}
                expired={expired}
                timeLeft={timeLeft}
                formatTime={formatTime}
                handleChange={handleChange}
                handleKeyDown={handleKeyDown}
                handleResend={handleResend}
                onSubmit={handleSubmit(onSubmit)}
                onBack={() => setStep(0)}
                isSubmitting={isSubmitting}
              />
            )}
          </FormProvider>

          <div className="flex items-center justify-center gap-1 mt-6 text-sm">
            <ShieldCheck size={18} style={{ color: "var(--color-primary)" }} />
            <span>Your information is secure</span>
          </div>
        </div>
      </div>
    </ContentWrapper>
  );
};

export default ForgotPasswordPage;
