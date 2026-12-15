import React from "react";
import { useFormContext } from "react-hook-form";
import FormActions from "../../supplier-registration/vendorProfileCompletion/components/FormActions";
import FormOtpInput from "@/components/shared/custom-inputs/FormOtpInput";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";

const VerifyOtpStep = ({
  phoneNumber: propPhoneNumber,
  otp,
  errors,
  expired,
  formatTime,
  handleResend,
  onSubmit,
  onBack,
  isSubmitting,
}) => {
  const { watch } = useFormContext();

  const phoneNumber = propPhoneNumber || watch("phoneNumber");

  return (
    <div className="w-full max-w-md mx-auto bg-[var(--color-white)]">
      <div className="text-center mb-7">
        <h1 className="text-xl font-semibold text-[var(--color-primary)]">
          Verify OTP
        </h1>

        <p className="text-sm text-[var(--color-overlay)] mt-2">
          Enter the 6-digit OTP sent to {phoneNumber}
        </p>
      </div>

      <div className="space-y-6">
        <FormOtpInput
          name="otp"
          label="OTP Code"
          required
          errors={errors.otp?.message}
        />

        <FormPhoneInput
          name="newPassword"
          label="New Password"
          type="password"
          required
          errors={errors.newPassword?.message}
        />

        <FormPhoneInput
          name="confirmPassword"
          label="Confirm Password"
          type="password"
          required
          errors={errors.confirmPassword?.message}
        />
      </div>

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

      <div className="mt-8">
        <FormActions
          cancelLabel="Back"
          submitLabel={expired ? "Resend OTP" : "Verify OTP"}
          onCancel={onBack}
          onSubmit={expired ? handleResend : onSubmit}
          loading={isSubmitting}
        />
      </div>
    </div>
  );
};

export default VerifyOtpStep;
