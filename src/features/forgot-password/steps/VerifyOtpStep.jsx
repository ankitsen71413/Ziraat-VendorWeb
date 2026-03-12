import React from "react";

import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import FormActions from "../../supplier-registration/vendorProfileCompletion/components/FormActions";

const VerifyOtpStep = ({
  otp,
  errors,
  expired,
  formatTime,
  handleResend,
  onSubmit,
  onBack,
  isSubmitting,
}) => {
  const otpComplete = otp.length === 6;

  return (
    <div className="w-full max-w-md mx-auto bg-[var(--color-white)]">

      {/* Header */}
      <div className="text-center mb-7">
        <div className="flex justify-center mb-3">
         
        </div>

        <h1 className="text-xl font-semibold text-[var(--color-primary)]">
          Verify OTP
        </h1>

        <p className="text-sm text-[var(--color-overlay)] mt-2">
          Enter the 6-digit verification code sent to your phone
        </p>
      </div>

      {/* OTP Input */}
      <div className="space-y-6">
        <FormPhoneInput
          name="otp"
          label="One Time Password"
          type="otp"
          required
          errors={errors.otp?.message}
        />
      </div>

      {/* Timer */}
      {!expired && (
        <p className="text-center text-sm mt-4">
          Code expires in{" "}
          <span className="font-semibold text-[var(--color-primary)]">
            {formatTime()}
          </span>
        </p>
      )}

      {expired && (
        <p className="text-center text-sm text-[var(--color-error)] mt-4">
          OTP expired. Request a new code.
        </p>
      )}

      {/* Actions */}
      <div className="mt-8">
        <FormActions
          cancelLabel="Back"
          submitLabel={expired ? "Resend OTP" : "Verify OTP"}
          onCancel={onBack}
          onSubmit={expired ? handleResend : onSubmit}
          disabled={!otpComplete && !expired}
          loading={isSubmitting}
        />
      </div>
    </div>
  );
};

export default VerifyOtpStep;