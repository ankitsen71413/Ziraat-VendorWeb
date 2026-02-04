import FormStepper from "@/components/shared/FormStepper";
import SectionTitle from "@/components/shared/SectionTitle";
import { PROFILE_STEPS } from "@/constants/stepperData";
import { otpSchema } from "@/features/farmer-registration/schemas/otpSchema";
import OtpVerificationSection from "@/features/farmer-registration/sections/OtpVerificationSection";
import ProfileSection from "@/features/farmer-registration/sections/ProfileSection";
import {
  useOtpVerifyMutation,
  useSendOtpMutation,
} from "@/features/supplier-registration/hooks/useOtpQuery";
import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";
import {
  useCheckUserExists,
  useLoginMutation,
  useProfileMutation,
} from "@/features/supplier-registration/hooks/vendorQueryHooks";
import { profileSchema } from "@/features/supplier-registration/schemas/profileSchema";
import FormActions from "@/features/supplier-registration/vendorProfileCompletion/components/FormActions";
import { useAuth } from "@/providers/AuthContext";
import { Box } from "@mui/material";
import { useState } from "react";
import { FormProvider } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import StepHeader from "../components/StepHeader";
import { DEFAULT_EMAIL } from "@/constants/constants";

export default function SignUp() {
  const [step, setStep] = useState(0);
  const [profileData, setProfileData] = useState(null);

  const navigate = useNavigate();
  const { setUserToken, setUserId } = useAuth();

  const stepSchemas = [profileSchema, otpSchema];
  const methods = useZodForm(stepSchemas[step]);

  const {
    handleSubmit,
    formState: { errors },
  } = methods;

  const { labels, descriptions } = PROFILE_STEPS;

  const { mutateAsync: verifyUserExists, isPending: isCheckingUser } =
    useCheckUserExists();

  const { mutateAsync: sendOtp, isPending: isSendingOtp } =
    useSendOtpMutation();

  const { mutateAsync: verifyOtp, isPending: isVerifyingOtp } =
    useOtpVerifyMutation();

  const { mutateAsync: signup, isPending: isSigningUp } = useProfileMutation();

  const { mutateAsync: login, isPending: isLoggingIn } = useLoginMutation();
  const isLoading =
    isCheckingUser ||
    isSendingOtp ||
    isVerifyingOtp ||
    isSigningUp ||
    isLoggingIn;

  const onSubmit = async (data) => {
    // console.log(data, "data...");

    const normalizedData = {
      ...data,
      email: data.email?.trim() || `${data.phone}@ziraat.codestrix.com`,
    };

    const getErrorMessage = (error, fallback = "Something went wrong") =>
      error?.response?.data?.message || error?.message || fallback;

    if (step === 0) {
      try {
        const existsRes = await verifyUserExists({
          phone: normalizedData.phone,
          email: normalizedData.email,
        });

        if (!existsRes?.success) {
          toast.error(existsRes.message);
          return;
        }

        const otpRes = await sendOtp(normalizedData.phone);
        if (!otpRes?.success) {
          toast.error(otpRes?.message || "Failed to send OTP");
          return;
        }

        setProfileData(normalizedData);
        setStep(1);
      } catch (error) {
        toast.error(getErrorMessage(error));
      }
    }

    if (step === 1) {
      try {
        const otpRes = await verifyOtp({
          phoneNumber: profileData.phone,
          otp: data.otp,
        });

        if (!otpRes?.success) {
          toast.error(otpRes?.message || "Invalid OTP");
          return;
        }

        const signupRes = await signup(profileData);
        if (!signupRes?.success) {
          toast.error(signupRes?.message || "Signup failed");
          return;
        }

        const loginRes = await login({
          mobileNumber: profileData.phone,
          password: profileData.password,
        });

        if (!loginRes?.success) {
          toast.error(loginRes?.message || "Login failed");
          return;
        }

        await setUserToken(loginRes.token);
        await setUserId(loginRes.user);

        navigate("/bussiness-screen");
        toast.success("Registered successfully");
      } catch (error) {
        toast.error(getErrorMessage(error));
      }
    }
  };

  const handleResendOtp = async () => {
    if (!profileData?.phone) {
      showErrorToast("Phone number not found");
      return;
    }

    try {
      const otpRes = await sendOtpMutate(profileData.phone);

      if (!otpRes?.success) {
        toast.error(otpRes?.message || "Failed to resend OTP");
        return;
      }

      showSuccessToast("OTP sent successfully");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to resend OTP");
    }
  };

  return (
    <FormProvider {...methods}>
      <Box component="form" onSubmit={handleSubmit(onSubmit)} mb={3}>
        <div className="w-full">
          <div className="flex items-center">
            <img
              src="/assets/images/ziraat.jpeg"
              alt="ziraat"
              width={80}
              height={80}
            />
          </div>

          {step == 0 && (
            <div className="flex justify-center mt-8 -mb-10">
              <SectionTitle title="Sign Up for Ziraat" centered />
            </div>
          )}
        </div>

        {/* <FormStepper activeStep={step} steps={labels} /> */}
        <div className=" pb-2 mt-16">
          <StepHeader
            activeStep={step}
            labels={labels}
            descriptions={descriptions}
          />
        </div>

        {step === 0 && <ProfileSection errors={errors} />}
        {step === 1 && (
          <OtpVerificationSection errors={errors} onResend={handleResendOtp} />
        )}

        <div className="flex justify-end">
          <div className="w-auto">
            <FormActions
              submitLabel={step === 0 ? "Send OTP" : "Verify & Register"}
              cancelLabel="Cancel"
              onCancel={() => navigate(-1)}
              onSubmit={handleSubmit(onSubmit)}
              loading={isLoading}
              disabled={isLoading}
            />
          </div>
        </div>
      </Box>
    </FormProvider>
  );
}
