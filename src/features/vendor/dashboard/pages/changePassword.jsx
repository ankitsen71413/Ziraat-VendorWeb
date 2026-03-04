import React from "react";
import { FormProvider } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import ContentWrapper from "@/components/shared/ContentWrapper";
import { useChangePassword } from "@/hooks/useChangePassword";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";

import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";
import { changePasswordSchema } from "@/features/farmer-registration/schemas/changePasswordSchema";
import FormActions from "@/features/supplier-registration/vendorProfileCompletion/components/FormActions";

const ChangePassword = () => {
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useChangePassword();

  const methods = useZodForm(changePasswordSchema);

  const {
    handleSubmit,
    formState: { errors },
    reset,
  } = methods;

  const onSubmit = async (data) => {
    try {
      setMessage(null);
      setIsError(false);

      await mutateAsync(data);

      reset();

      setMessage("Password updated successfully");

      setTimeout(() => {
        navigate("/");
      }, 1200);
    } catch (error) {
      const backendError =
        error?.response?.data?.[0]?.description ||
        error?.response?.data?.message ||
        "Something went wrong";

      setMessage(backendError);
      setIsError(true);
    }
  };

  return (
    <ContentWrapper>
      <div className="w-full min-h-[calc(100vh-80px)] flex items-center justify-center px-4">
        <div
          className="
          w-full
          max-w-md
          bg-[var(--color-white)]
        
          rounded-2xl
          shadow-sm
          p-8
        "
        >
          <h1
            className="text-xl font-semibold text-center"
            style={{ color: "var(--color-black)" }}
          >
            Change Password
          </h1>

          <p
            className="text-sm text-center mt-2 mb-6"
            style={{ color: "var(--color-neutral)" }}
          >
            Keep your account secure by updating your password
          </p>

          <div className="w-16 h-[2px] bg-[var(--color-primary)] mx-auto mb-6 rounded-full" />

          <FormProvider {...methods}>
            <div className="flex flex-col gap-5">
              <FormPhoneInput
                name="currentPassword"
                label="Current Password"
                type={"password"}
                required
                errors={errors.currentPassword?.message}
              />

              <FormPhoneInput
                name="newPassword"
                label="New Password"
                type={"password"}
                required
                errors={errors.newPassword?.message}
              />

              <FormPhoneInput
                name="confirmPassword"
                label="Confirm Password"
                type={"password"}
                required
                errors={errors.confirmPassword?.message}
              />
              <FormActions
                cancelLabel={"cancel"}
                submitLabel={"Update Password"}
                onCancel={() => navigate("/settings")}
                disabled={isPending}
                loading={isPending}
                onSubmit={handleSubmit(onSubmit)}
              />
            </div>
          </FormProvider>
        </div>
      </div>
    </ContentWrapper>
  );
};

export default ChangePassword;
