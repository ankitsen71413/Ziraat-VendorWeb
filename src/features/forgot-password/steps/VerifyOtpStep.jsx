import React, { useRef, useState, useEffect } from "react";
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
    <>
      <h1 className="text-xl font-semibold text-center mb-1">Enter OTP</h1>

      <div className="flex justify-between">
        <FormPhoneInput
          name="otp"
          label="One Time Password"
          type="otp"
          required
          errors={errors.otp?.message}
        />
      </div>

      {!expired && (
        <p className="text-center text-sm">Code expires in {formatTime()}</p>
      )}

      <FormActions
        cancelLabel="Back"
        submitLabel={expired ? "Resend OTP" : "Verify OTP"}
        onCancel={onBack}
        onSubmit={expired ? handleResend : onSubmit}
        disabled={!otpComplete && !expired}
        loading={isSubmitting}
      />
    </>
  );
};
export default VerifyOtpStep;
