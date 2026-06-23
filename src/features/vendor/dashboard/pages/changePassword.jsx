import React from "react";
import { FormProvider } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import ContentWrapper from "@/components/shared/ContentWrapper";
import { useChangePassword } from "@/hooks/useChangePassword";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";

import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";
import { changePasswordSchema } from "@/features/farmer-registration/schemas/changePasswordSchema";
import FormActions from "@/features/supplier-registration/vendorProfileCompletion/components/FormActions";
import { toast } from "react-toastify";
import { Lock } from "lucide-react";

const ChangePassword = () => {
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useChangePassword();

  const methods = useZodForm(changePasswordSchema);

  const {
    handleSubmit,
    formState: { errors },
    reset,
  } = methods;
  console.log(errors, "errors....");

  const onSubmit = async (data) => {
    try {
      await mutateAsync(data);

      reset();

      toast.success("Password Updated");

      setTimeout(() => {
        navigate("/");
      }, 1200);
    } catch (error) {
      const backendError =
        error?.response?.data?.[0]?.description ||
        error?.response?.data?.message ||
        "Something went wrong";

      toast.error(backendError);
    }
  };

  return (
    <ContentWrapper>
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
  <div
    className="
      w-full max-w-md
      bg-[var(--color-white)]
      rounded-2xl
      shadow-sm
      
    "
  >
    {/* Icon */}
    <div className="flex justify-center ">
      <div
        className="
          h-16 w-16
          rounded-2xl
          bg-[var(--color-primary)]/10
          flex items-center justify-center
        "
      >
        <Lock
          size={30}
          className="text-[var(--color-primary)]"
        />
      </div>
    </div>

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
          type="password"
          required
          errors={errors.currentPassword?.message}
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

        <FormActions
          cancelLabel="Cancel"
          submitLabel="Update Password"
          onCancel={() => navigate(-1)}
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
