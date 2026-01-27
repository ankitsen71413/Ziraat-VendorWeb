import React, { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box } from "@mui/material";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import ProfileSection from "./sections/ProfileSection";
import OtpVerificationSection from "./sections/OtpVerificationSection";
import FormNavigation from "./components/FormNavigation";
import SectionTitle from "@/components/shared/SectionTitle";
import StepHeader from "@/features/auth/components/StepHeader";
import FormStepper from "@/components/shared/FormStepper";

import { profileSchema } from "@/features/supplier-registration/schemas/profileSchema";
import { PROFILE_STEPS } from "@/constants/stepperData";
import { PROFILE_FIELDS, OTP_FIELDS } from "@/constants/profileFields";

import { setItemsInLocalStorage } from "@/utils/localStorage";
import {
  useOtpVerifyMutation,
  useProfileMutation,
} from "@/hooks/useFarmerProfileMutations";
import { useZodForm } from "../supplier-registration/hooks/useZodForm";
import { useSendOtpMutation } from "@/features/supplier-registration/hooks/useOtpQuery";
import { useAuth } from "@/providers/AuthContext";
import { useCheckUserExists, useLoginMutation } from "../supplier-registration/hooks/vendorQueryHooks";
import { otpSchema } from "./schemas/otpSchema";
import { useFileUploadMutation } from "../supplier-registration/hooks/useFileUpload";

const stepSchemas = [profileSchema, otpSchema];
const stepLabels = ["Profile", "OTP Verification"];

export default function SignUpPage({errors, control}) {

  

   const [step, setStep] = useState(0);
  const { setUserId, setUserToken } = useAuth();

  const [profileData, setProfileData] = useState(null);

  

  // const [otpSent, setOtpSent] = useState(false);
  // const navigate = useNavigate();
  const { labels, descriptions } = PROFILE_STEPS || {};

  const { mutateAsync: signupMutate, isPending: isSignupPending } =
    useProfileMutation();
  const { mutateAsync: verifyOtpMutate, isPending: isOtpPending } =
    useOtpVerifyMutation();
  const { mutateAsync: loginMutate } = useLoginMutation();

  const { mutateAsync: verifyUserExists, isPending: isUserExistsPending } =
    useCheckUserExists();

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  const { mutateAsync: sendOtpMutate, isPending: isSendingOtp } =
    useSendOtpMutation();

     const { mutateAsync: uploadFileAsync } = useFileUploadMutation();
    
          // SignUpPage.jsx

const handleProfilePicChange = async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  // ... (validation checks) ...

  try {
    // 1. Upload the file
    const uploadRes = await uploadFileAsync({
      file,
      UserType: "supplier",
      UserId: "temp-id",
      FileCategory: "profile",
    });

    const fileUrl = uploadRes?.data?.fileUrl;

    if (fileUrl) {
      console.log("Saving URL to form:", fileUrl);
      
      // 2. Set the value for the BACKEND field "profilePic"
      // This is the field your backend reads. It will now be a String.
      setValue("profilePic", fileUrl, { 
        shouldValidate: true, 
        shouldDirty: true 
      });

      toast.success("Image uploaded successfully");
    }
  } catch (err) {
    // ... handle error
  }
};

  // const onSubmit = async (data) => {
  //   if (step === 0) {
  //     try {
  //       setProfileData(data);

  //       const existsRes = await verifyUserExists({
  //         phone: data.phone,
  //         email: data.email,
  //       });

  //       console.log(existsRes, "existsres.");

  //       if (existsRes?.success === false) {
  //         showErrorToast(existsRes.message);
  //         return;
  //       }

  //       const otpRes = await sendOtpMutate(data.phone);
  //       if (!otpRes?.success) {
  //         showErrorToast(otpRes?.message || "Failed to send OTP");
  //         return;
  //       }

  //       nextStep();
  //     } catch (error) {
  //       console.log(error, "error");

  //       showErrorToast(
  //         error.response.data.message || "Something went wrong try again later"
  //       );
  //     }
  //   }

  //   if (step === 1) {
  //     try {
  //       const otpRes = await verifyOtpMutate({
  //         phoneNumber: profileData.phone,
  //         otp: data.otp,
  //       });

  //       if (
  //         !otpRes?.success &&
  //         otpRes?.message !== "OTP verified successfully."
  //       ) {
  //         showErrorToast(otpRes?.message || "Invalid OTP");
  //         return;
  //       }

  //       const signupRes = await signupMutate(profileData);
  //       if (!signupRes?.success) {
  //         showErrorToast(signupRes?.message || "Signup failed");
  //         return;
  //       }

  //       const loginRes = await loginMutate({
  //         mobileNumber: profileData.phone,
  //         password: profileData.password,
  //       });

  //       if (!loginRes?.token) {
  //         showErrorToast("Login failed");
  //         return;
  //       }

  //       await setUserToken(loginRes?.token);
  //       await setUserId(loginRes?.user);

  //       router.push(ROUTES.USER.HOME);
  //       showSuccessToast("Logged in Successfully");
  //     } catch (error) {
  //       const backendError =
  //         error?.response?.data?.[0]?.description ||
  //         error?.response?.data?.message ||
  //         "Something went wrong";
  //       showErrorToast(backendError);
  //     }
  //   }
  // };

  // const handleResendOtp = async () => {
  //   if (!profileData?.phone) {
  //     showErrorToast("Phone number not found");
  //     return;
  //   }

  //   try {
  //     const otpRes = await sendOtpMutate(profileData.phone);

  //     if (!otpRes?.success) {
  //       showErrorToast(otpRes?.message || "Failed to resend OTP");
  //       return;
  //     }

  //     showSuccessToast("OTP sent successfully");
  //   } catch (error) {
  //     showErrorToast(error?.response?.data?.message || "Failed to resend OTP");
  //   }
  // };

  const isLoading =
    isSignupPending || isOtpPending || isUserExistsPending || isSendingOtp;
  // if (isLoading) {
  //   return <Loader />;
  // }
  // const [step, setStep] = useState(0);
  // const [otpSent, setOtpSent] = useState(false);
  // const navigate = useNavigate();
  // const { labels, descriptions } = PROFILE_STEPS || {};

  // const { mutateAsync: signupMutate, isPending: isSignupPending } =
  //   useProfileMutation();
  // const { mutateAsync: verifyOtpMutate, isPending: isOtpPending } =
  //   useOtpVerifyMutation();

  // const methods = useForm({
  //   resolver: zodResolver(stepSchemas[step]),
  //   mode: "onChange",
  // });

  // const {
  //   watch,
  //   trigger,
  //   register,
  //   formState: { errors },
  // } = methods;
  // const values = watch();

  // const nextStep = async () => {
  //   const stepFields = step === 0 ? PROFILE_FIELDS : OTP_FIELDS;
  //   const valid = await trigger(stepFields);

  //   if (!valid) return;

  //   if (step === 0 && !otpSent) {
  //     try {
  //       const payload = {
  //         Email: values.email,
  //         FullName: values.fullName,
  //         Phone: values.phone,
  //         Password: values.password,
  //         ConfirmPassword: values.confirmPassword,
  //         Age: values.age,
  //         Gender: values.gender,
  //       };

  //       await signupMutate(payload);
  //       toast.success("Signup successful! OTP sent to your phone.");
  //       setOtpSent(true);
  //       setStep(1);
  //     } catch (error) {
  //       console.error("❌ Signup failed:", error);
  //       toast.error(error.response?.data?.message || "Signup failed");
  //     }
  //     return;
  //   }

  //   if (valid) setStep((s) => Math.min(stepLabels.length - 1, s + 1));
  // };

  // const prevStep = () => setStep((s) => Math.max(0, s - 1));

  // const handleSubmitClick = async () => {
  //   if (step !== 1) return nextStep();

  //   const valid = await trigger(["otp"]);
  //   if (!valid) {
  //     toast.error("Please enter the OTP");
  //     return;
  //   }

  //   try {
  //     const payload = { phone: values.phone, otp: values.otp };
  //     await verifyOtpMutate(payload);
  //     toast.success("OTP verified successfully!");
  //     setItemsInLocalStorage("token", "signedUp");
  //     navigate("/login");
  //   } catch (error) {
  //     console.error("❌ OTP verification failed:", error);
  //     toast.error(error.response?.data?.message || "OTP verification failed");
  //   }
  // };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        bgcolor: "var(--color-gray-light)",
      }}
    >
        <Box
          component="form"
          onSubmit={(e) => e.preventDefault()}
          sx={{
            borderRadius: 3,
            width: "100%",
            bgcolor: "var(--color-white)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div className="py-10">
            <SectionTitle
              title="Vendor Registration"
              className="lg:text-4xl text-2xl font-bold text-center mb-0 text-[var(--color-black)]"
              centered
            />
          </div>

          <FormStepper activeStep={step} steps={labels} />
          <StepHeader
            activeStep={step}
            labels={labels}
            descriptions={descriptions}
          />

          <Box
            sx={{
              width: "100%",
              border: "1px solid var(--color-black-light)",
              borderRadius: 2,
              py: 3,
              position: "relative",
              opacity: isSignupPending || isOtpPending ? 0.6 : 1,
              pointerEvents: isSignupPending || isOtpPending ? "none" : "auto",
            }}
          >
            {step === 0 && (
              <ProfileSection
                // register={register}
                errors={errors}
                control={control}
                onProfilePicChange={handleProfilePicChange}
              />
            )}
            {step === 1 && (
              <OtpVerificationSection 
              // register={register} 
              errors={errors} />
            )}

            {/* <FormNavigation
              step={step}
              totalSteps={stepLabels.length}
              nextStep={nextStep}
              prevStep={prevStep}
              handleSubmit={handleSubmit(onSubmit)}
              isPending={isSignupPending || isOtpPending}
            /> */}
          </Box>
        </Box>
    </Box>
  );
}
