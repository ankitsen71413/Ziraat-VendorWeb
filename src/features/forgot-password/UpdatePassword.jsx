import React from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FormProvider } from "react-hook-form";
import { ShieldCheck } from "lucide-react";

import ContentWrapper from "@/components/shared/ContentWrapper";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";
import { resetPasswordSchema } from "./schemas/forgotPasswordSchema";
import FormActions from "../supplier-registration/vendorProfileCompletion/components/FormActions";

const ResetPasswordPage = () => {
  const navigate = useNavigate();

  const methods = useZodForm(resetPasswordSchema);

  const {
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;

  const onSubmit = async (data) => {
    try {
      console.log(data);

      toast.success("Password updated successfully");
      navigate("/login");
    } catch (error) {
      toast.error("Failed to update password");
    }
  };

  return (
    <ContentWrapper>
      <div className="fixed inset-0 flex items-center justify-center bg-[var(--color-white)] px-4">

        {/* Card */}
        <div className="w-full max-w-md px-6 py-10 sm:px-8">

          {/* Logo */}
          <div className="flex justify-center mb-6">
            <img
              src="/assets/images/ziraat.jpeg"
              alt="ziraat"
              className="w-24"
            />
          </div>

        

          {/* Title */}
          <div className="text-center mb-6">
            <h1 className="text-xl font-semibold">Reset Password</h1>
            <p className="text-sm mt-1">
              Create a new password for your account
            </p>
          </div>

          {/* Form */}
          <FormProvider {...methods}>
            <form className="flex flex-col gap-4">

              <FormPhoneInput
                name="password"
                label="New Password"
                type="password"
                required
                errors={errors.password?.message}
              />

              <FormPhoneInput
                name="confirmPassword"
                label="Confirm Password"
                type="password"
                required
                errors={errors.confirmPassword?.message}
              />

              <FormActions
                cancelLabel="Back"
                submitLabel="Update Password"
                onCancel={() => navigate(-1)}
                onSubmit={handleSubmit(onSubmit)}
                loading={isSubmitting}
              />

            </form>
          </FormProvider>

          {/* Security */}
          <div className="flex items-center justify-center gap-1 mt-6 text-sm">
            <ShieldCheck
            style={{ color: "var(--color-primary)" }}
            size={18} />
            <span>Your information is secure</span>
          </div>

        </div>
      </div>
    </ContentWrapper>
  );
};

export default ResetPasswordPage;