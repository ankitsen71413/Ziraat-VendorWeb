import React from "react";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import FormActions from "../../supplier-registration/vendorProfileCompletion/components/FormActions";

const ForgotPasswordStep = ({ errors, onSubmit, isSubmitting }) => {
  return (
    <>
      <div className="text-center mb-6">
        <h1 className="text-xl font-semibold">Forgot Password</h1>
        <p className="text-sm mt-1">
          Enter your registered phone number to receive OTP
        </p>
      </div>

      <FormPhoneInput
        name="phone"
        label="Phone number"
        type="phone"
        required
        errors={errors.phone?.message}
      />

      <FormActions
        cancelLabel="Back"
        submitLabel="Send OTP"
        onCancel={() => window.history.back()}
        onSubmit={onSubmit}
        loading={isSubmitting}
      />
    </>
  );
};

export default ForgotPasswordStep;
