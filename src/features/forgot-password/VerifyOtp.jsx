import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Box } from "@mui/material";
import { FormProvider } from "react-hook-form";
import { ShieldCheck } from "lucide-react";

import ContentWrapper from "@/components/shared/ContentWrapper";
import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";
import { verifyOtpSchema } from "./schemas/forgotPasswordSchema";
import FormActions from "../supplier-registration/vendorProfileCompletion/components/FormActions";

const VerifyOtpPage = () => {
  const navigate = useNavigate();

  const methods = useZodForm(verifyOtpSchema);

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = methods;

  const otp = watch("otp") || "";
  const inputsRef = useRef([]);

  const [timeLeft, setTimeLeft] = useState(60);
  const [expired, setExpired] = useState(false);

  /* AUTO FOCUS FIRST INPUT */

  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  /* TIMER */

  useEffect(() => {
    if (timeLeft === 0) {
      setExpired(true);
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  const formatTime = () => {
    const seconds = timeLeft % 60;
    return `0:${seconds.toString().padStart(2, "0")}`;
  };

  /* OTP INPUT */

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

  /* VERIFY */

  const onSubmit = (data) => {
    console.log(data);

    toast.success("OTP verified");

    navigate("/reset-password");
  };

  const handleResend = () => {
    toast.success("OTP resent successfully");

    setTimeLeft(60);
    setExpired(false);
    setValue("otp", "");

    inputsRef.current[0]?.focus();
  };

  const otpComplete = otp.length === 6;

  return (
    <ContentWrapper>
      <div className="fixed inset-0 flex items-center justify-center bg-[var(--color-white)] px-4">

        <div className="w-full max-w-md px-6 py-10 sm:px-8">

          {/* Logo */}
          <div className="flex justify-center mb-6">
            <img src="/assets/images/ziraat.jpeg" className="w-24" alt="ziraat" />
          </div>


          {/* Title */}
          <h1 className="text-xl font-semibold text-center mb-1">
            Enter OTP
          </h1>

          <p className="text-center text-sm text-[var(--color-overlay)] mb-6">
            Enter the 6-digit OTP sent to your registered mobile number
          </p>

          <Box>
            <FormProvider {...methods}>
              <form className="flex flex-col gap-4">

                {/* OTP BOXES */}
                <div className="flex justify-between">
                  {[...Array(6)].map((_, index) => (
                    <input
                      key={index}
                      ref={(el) => (inputsRef.current[index] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength="1"
                      value={otp[index] || ""}
                      onChange={(e) =>
                        handleChange(e.target.value, index)
                      }
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      className="
                        w-12 h-12
                        text-center
                        text-lg
                        border
                        border-[var(--color-overlay)]
                        rounded-lg
                        outline-none
                        focus:border-[var(--color-primary)]
                        focus:ring-1
                        focus:ring-[var(--color-primary)]
                      "
                    />
                  ))}
                </div>

                {/* ERROR */}
                {errors.otp && (
                  <p className="text-[var(--color-error)] text-sm">
                    {errors.otp.message}
                  </p>
                )}

                {/* TIMER */}
                {!expired && (
                  <p className="text-center text-sm text-[var(--color-overlay)]">
                    Code expires in {formatTime()}
                  </p>
                )}

                {/* ACTION BUTTONS */}
                {!expired ? (
                  <FormActions
                    cancelLabel="Back"
                    submitLabel="Verify OTP"
                    onCancel={() => navigate(-1)}
                    onSubmit={handleSubmit(onSubmit)}
                    disabled={!otpComplete}
                    loading={isSubmitting}
                  />
                ) : (
                  <FormActions
                    cancelLabel="Back"
                    submitLabel="Resend OTP"
                    onCancel={() => navigate(-1)}
                    onSubmit={handleResend}
                  />
                )}

              </form>
            </FormProvider>
          </Box>

          {/* Security */}
          <div className="flex items-center justify-center gap-1 mt-6 text-sm">
            <ShieldCheck
              style={{ color: "var(--color-primary)" }}
              size={18}
            />
            <span>Your information is secure</span>
          </div>

        </div>
      </div>
    </ContentWrapper>
  );
};

export default VerifyOtpPage;