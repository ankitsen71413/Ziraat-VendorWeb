import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import ContentWrapper from "@/components/shared/ContentWrapper";

import {
  forgotPasswordSchema,
  verifyOtpSchema,
} from "./schemas/forgotPasswordSchema";

import ForgotPasswordStep from "./steps/ForgotPasswordStep";
import VerifyOtpStep from "./steps/VerifyOtpStep";
import {
  useSendOtpMutation,
  useVerifyOtpMutation,
} from "./hooks/useForgotPassword";
import ReloginPopup from "../vendor/components/ReLoginPopup";

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const stepRef = useRef(0);
  stepRef.current = step;
  const [submittedPhone, setSubmittedPhone] = useState("");
  const { mutateAsync: sendOtp, isPending: sendingOtp } = useSendOtpMutation();
  const { mutateAsync: verifyOtp, isPending: verifyingOtp } =
    useVerifyOtpMutation();
  const [showSuccess, setShowSuccess] = useState(false);

  const methods = useForm({
    resolver: (values, context, options) => {
      const activeSchema =
        stepRef.current === 0 ? forgotPasswordSchema : verifyOtpSchema;
      return zodResolver(activeSchema)(values, context, options);
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    formState: { errors, isSubmitting },
  } = methods;

  const otp = watch("otp") || "";
  const inputsRef = useRef([]);

  const [timeLeft, setTimeLeft] = useState(60);
  const [expired, setExpired] = useState(false);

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

  const handleResend = async () => {
    try {
      const phoneNumber = submittedPhone || watch("phoneNumber");
      if (!phoneNumber) {
        toast.error("Phone number is missing. Please go back and enter it again.");
        setStep(0);
        return;
      }

      await sendOtp({ phoneNumber });

      toast.success("OTP resent successfully");

      setTimeLeft(60);
      setExpired(false);
      setValue("otp", "");
      clearErrors("otp");
    } catch (error) {
      toast.error(
        error?.response?.data?.error ||
          error?.response?.data?.message ||
          "Failed to resend OTP",
      );
    }
  };
  const onSubmit = async (data) => {
    try {
      if (step === 0) {
        const phone = data.phoneNumber;
        await sendOtp({
          phoneNumber: phone,
        });

        setSubmittedPhone(phone);
        setTimeLeft(60);
        setExpired(false);
        setValue("otp", "");
        setValue("newPassword", "");
        setValue("confirmPassword", "");
        clearErrors();
        toast.success("OTP sent to your phone");
        setStep(1);
      } else {
        const phone = submittedPhone || watch("phoneNumber");
        if (!phone) {
          toast.error("Phone number is missing. Please go back and try again.");
          setStep(0);
          return;
        }
        await verifyOtp({
          phoneNumber: phone,
          otp: data.otp,
          newPassword: data.newPassword,
          confirmPassword: data.confirmPassword,
        });
        setShowSuccess(true);
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.error ||
          error?.response?.data?.message ||
          "Something went wrong",
      );
    }
  };

  return (
    <ContentWrapper>
      <div className="fixed inset-0 flex items-center justify-center bg-[var(--color-white)] px-4">
        <div className="w-full max-w-md">
          <div className="flex justify-center mb-6">
            <img src="/assets/images/ziraat.jpeg" className="w-24" />
          </div>

          <FormProvider {...methods}>
            {step === 0 && (
              <ForgotPasswordStep
                errors={errors}
                isSubmitting={isSubmitting}
                onSubmit={handleSubmit(onSubmit)}
                onCancel={() => {
                  setValue("phoneNumber", "");
                  navigate("/login");
                  setTimeLeft(60);
                  setExpired(false);
                }}
              />
            )}

            {step === 1 && (
              <VerifyOtpStep
                phoneNumber={submittedPhone}
                errors={errors}
                otp={otp}
                inputsRef={inputsRef}
                expired={expired}
                timeLeft={timeLeft}
                formatTime={formatTime}
                handleResend={handleResend}
                onSubmit={handleSubmit(onSubmit)}
                // onBack={() => setStep(0)}
                onBack={() => {
                  setStep(0);
                  setValue("otp", ""); // clear OTP
                  setTimeLeft(60); // reset timer
                  setExpired(false); // reset expiry
                }}
                isSubmitting={isSubmitting}
              />
            )}
          </FormProvider>
          <ReloginPopup
            open={showSuccess}
            onConfirm={() => navigate("/login")}
            title="Password Updated"
            description="Your password has been changed successfully. Please login again."
            buttonText="Go to Login"
            Icon={CheckCircle2}
          />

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
