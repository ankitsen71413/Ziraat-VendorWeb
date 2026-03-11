import React from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FormProvider } from "react-hook-form";
import { ShieldCheck } from "lucide-react";

import ContentWrapper from "@/components/shared/ContentWrapper";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";

import FormActions from "../supplier-registration/vendorProfileCompletion/components/FormActions";
import { forgotPasswordSchema } from "./schemas/forgotPasswordSchema";

const ForgotPasswordPage = () => {
  const navigate = useNavigate();

  const methods = useZodForm(forgotPasswordSchema);

  const {
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;

  const onSubmit = (data) => {
    console.log(data);

    toast.success("OTP sent to your phone");

    navigate("/verify-otp", {
      state: { phone: data.phone },
    });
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
            <h1 className="text-xl font-semibold">
              Forgot Password
            </h1>

            <p className="text-sm text-[var(--color-overlay)] mt-1">
              Enter your registered phone number <br />
              to receive an OTP
            </p>
          </div>

          {/* Form */}
          <FormProvider {...methods}>
            <form className="flex flex-col gap-4">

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
                onCancel={() => navigate(-1)}
                onSubmit={handleSubmit(onSubmit)}
                loading={isSubmitting}
              />

            </form>
          </FormProvider>

          {/* Security */}
          <div className="flex items-center text-[var(--color-overlay)] justify-center gap-1 mt-6 text-sm">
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

export default ForgotPasswordPage;