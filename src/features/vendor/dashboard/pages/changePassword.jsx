import React, { useState } from "react";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { CircularProgress } from "@mui/material";
import { FormProvider } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import ContentWrapper from "@/components/shared/ContentWrapper";
import { useChangePassword } from "@/hooks/useChangePassword";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";

import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";
import { changePasswordSchema } from "@/features/farmer-registration/schemas/changePasswordSchema";

const ChangePassword = () => {
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useChangePassword();

  const methods = useZodForm(changePasswordSchema);

  const {
    handleSubmit,
    formState: { errors },
    reset,
  } = methods;

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [message, setMessage] = useState(null);
  const [isError, setIsError] = useState(false);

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

        {/* Card */}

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

          {/* Logo */}

          <div className="flex justify-center mb-6">
            <img
              src="/assets/images/ziraat.jpeg"
              alt="ziraat"
              className="w-20 object-contain"
            />
          </div>

          {/* Title */}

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

          {/* Divider */}

          <div className="w-16 h-[2px] bg-[var(--color-primary)] mx-auto mb-6 rounded-full" />

          <FormProvider {...methods}>
            <div className="flex flex-col gap-5">

              {/* Current Password */}

              <FormPhoneInput
                name="currentPassword"
                label="Current Password"
                type={showCurrent ? "text" : "password"}
                required
                errors={errors.currentPassword?.message}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowCurrent(!showCurrent)}
                    className="text-[var(--color-primary)]"
                  >
                    {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />

              {/* New Password */}

              <FormPhoneInput
                name="newPassword"
                label="New Password"
                type={showNew ? "text" : "password"}
                required
                errors={errors.newPassword?.message}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowNew(!showNew)}
                    className="text-[var(--color-primary)]"
                  >
                    {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />

              {/* Confirm Password */}

              <FormPhoneInput
                name="confirmPassword"
                label="Confirm Password"
                type={showConfirm ? "text" : "password"}
                required
                errors={errors.confirmPassword?.message}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="text-[var(--color-primary)]"
                  >
                    {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />

              {/* Message */}

              {message && (
                <p
                  className="text-sm text-center"
                  style={{
                    color: isError
                      ? "var(--color-error)"
                      : "var(--color-primary)",
                  }}
                >
                  {message}
                </p>
              )}

              {/* Submit Button */}

              <button
                type="button"
                disabled={isPending}
                onClick={handleSubmit(onSubmit)}
                className="
                w-full
                py-3
                rounded-xl
                font-medium
                transition
                disabled:opacity-60
                hover:opacity-90
                flex
                items-center
                justify-center
                "
                style={{
                  backgroundColor: "var(--color-primary)",
                  color: "var(--color-white)",
                }}
              >
                {isPending ? (
                  <CircularProgress
                    size={22}
                    sx={{ color: "var(--color-white)" }}
                  />
                ) : (
                  "Update Password"
                )}
              </button>

              {/* Back */}

              <button
                type="button"
                onClick={() => navigate(-1)}
                className="
                flex
                items-center
                justify-center
                gap-2
                text-sm
                mt-2
                hover:underline
                "
                style={{ color: "var(--color-primary)" }}
              >
                <ArrowLeft size={16} />
                Back to Profile
              </button>

            </div>
          </FormProvider>
        </div>
      </div>
    </ContentWrapper>
  );
};

export default ChangePassword;