import React from "react";

import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import FormActions from "../../supplier-registration/vendorProfileCompletion/components/FormActions";

const ForgotPasswordStep = ({ errors, onSubmit, isSubmitting, onCancel }) => {
  return (
    <div className="w-full max-w-md mx-auto bg-[var(--color-white)] ">
      <div className="text-center mb-8">
        <h1 className="text-xl font-semibold text-[var(--color-primary)]">
          Forgot Password
        </h1>

        <p className="text-sm text-[var(--color-overlay)] mt-2">
          Enter your phone number to receive OTP
        </p>
      </div>

      <div className="space-y-6">
        <FormPhoneInput
          name="phoneNumber"
          label="Phone Number"
          type="phone"
          required
          errors={errors.phoneNumber?.message}
        />
      </div>

      <div className="mt-8">
        <FormActions
          cancelLabel="Back"
          submitLabel="Send OTP"
          onCancel={onCancel}
          // onCancel={() => window.history.back()}
          onSubmit={onSubmit}
          loading={isSubmitting}
        />
      </div>
    </div>
  );
};

export default ForgotPasswordStep;
