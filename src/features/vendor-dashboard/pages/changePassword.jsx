import React, { useState, useEffect } from "react";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { CircularProgress } from "@mui/material";
import { FormProvider, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import ContentWrapper from "@/components/shared/ContentWrapper";
import { useChangePassword } from "@/hooks/useChangePassword";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";

const ChangePassword = () => {
  const { mutateAsync, isPending } = useChangePassword();
  const navigate = useNavigate();

  const methods = useForm({
    mode: "onChange",
  });

  const {
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = methods;

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [message, setMessage] = useState(null);
  const [isError, setIsError] = useState(false);

  const newPassword = watch("newPassword");

  // Clear message when typing
  useEffect(() => {
    const subscription = watch(() => {
      if (message) {
        setMessage(null);
        setIsError(false);
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, message]);

  const onSubmit = async (data) => {
    setMessage(null);
    setIsError(false);

    try {
      await mutateAsync(data);
      reset();
      navigate("/"); // redirect to home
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
      <div
        className="
          w-full
          min-h-[calc(100vh-80px)]
          flex
          items-center
          justify-center
         
          lg:overflow-hidden
        "
      >
        <div className="w-full max-w-md sm:max-w-lg py-8">
          
          {/* Header */}
          <div className="flex flex-col items-center mb-12">
            <img
              src="/assets/images/ziraat.jpeg"
              alt="ziraat"
              className="w-20 sm:w-24 object-contain"
            />

            <h1 className="text-xl sm:text-2xl font-semibold mt-4 text-center text-[var(--color-black)]">
              Change Password
            </h1>

            <p className="text-sm text-[var(--color-black)] mt-2 text-center max-w-sm leading-relaxed">
              Keep your account secure by updating your password.
            </p>

            <div className="w-20 h-[2px] bg-[var(--color-primary)] mt-4 rounded-full" />
          </div>

          <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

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
                    className="text-[var(--color-primary)] transition"
                  >
                    {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />

              <FormPhoneInput
                name="newPassword"
                label="New Password"
                type={showNew ? "text" : "password"}
                required
                errors={errors.newPassword?.message}
                validation={{
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters required",
                  },
                }}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowNew(!showNew)}
                    className="text-[var(--color-primary)] transition"
                  >
                    {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />

              <FormPhoneInput
                name="confirmPassword"
                label="Confirm Password"
                type={showConfirm ? "text" : "password"}
                required
                errors={errors.confirmPassword?.message}
                validation={{
                  validate: (value) =>
                    value === newPassword || "Passwords do not match",
                }}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="text-[var(--color-primary)] transition"
                  >
                    {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />

              {/* Inline Message */}
              {message && (
                <div
                  className={`text-sm text-center ${
                    isError
                      ? "text-[var(--color-error)]"
                      : "text-[var(--color-primary)]"
                  }`}
                >
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="
                  w-full py-3 rounded-xl font-medium
                  text-[var(--color-white)]
                  bg-[var(--color-primary)]
                 
                "
              >
                {isPending ? (
                  <div className="flex justify-center">
                    <CircularProgress size={22} sx={{ color: "#fff" }} />
                  </div>
                ) : (
                  "Update Password"
                )}
              </button>

            </form>
          </FormProvider>

          {/* Back Button */}
          <div className="mt-4 text-center text-sm">
            <button
              type="button"
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 text-[var(--color-primary)] hover:underline transition"
            >
              <ArrowLeft size={16} />
              Back to Profile
            </button>
          </div>

        </div>
      </div>
    </ContentWrapper>
  );
};

export default ChangePassword;