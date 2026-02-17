// import { FormProvider } from "react-hook-form";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import { useEffect, useState } from "react";

// import { otpSchema } from "@/features/farmer-registration/schemas/otpSchema";
// import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";
// import {
//   useOtpVerifyMutation,
//   useSendOtpMutation,
// } from "@/features/supplier-registration/hooks/useOtpQuery";
// import {
//   useLoginMutation,
//   useProfileMutation,
// } from "@/features/supplier-registration/hooks/vendorQueryHooks";
// import OtpVerificationSection from "@/features/farmer-registration/sections/OtpVerificationSection";
// import { useAuth } from "@/providers/AuthContext";

// export default function OtpScreen() {
//   const navigate = useNavigate();
//   const { setUserToken, setUserId } = useAuth();

//   const methods = useZodForm(otpSchema);
//   const {
//     handleSubmit,
//     formState: { errors },
//   } = methods;

//   const [profileData, setProfileData] = useState(null);

//   const { mutateAsync: verifyOtp } = useOtpVerifyMutation();
//   const { mutateAsync: signup } = useProfileMutation();
//   const { mutateAsync: login } = useLoginMutation();
//   const { mutateAsync: sendOtp } = useSendOtpMutation();

//   // 🔄 Restore profile data on refresh
//   useEffect(() => {
//     const stored = localStorage.getItem("signup_profile");
//     if (!stored) {
//       navigate("/signup");
//       return;
//     }
//     setProfileData(JSON.parse(stored));
//   }, []);

//   const onSubmit = async ({ otp }) => {
//     try {
//       const otpRes = await verifyOtp({
//         phoneNumber: profileData.phone,
//         otp,
//       });

//       if (!otpRes?.success) {
//         toast.error("Invalid OTP");
//         return;
//       }

//       const signupRes = await signup(profileData);
//       if (!signupRes?.success) {
//         toast.error("Signup failed");
//         return;
//       }

//       const loginRes = await login({
//         mobileNumber: profileData.phone,
//         password: profileData.password,
//       });

//       await setUserToken(loginRes.token);
//       await setUserId(loginRes.user);

//       localStorage.removeItem("signup_profile");

//       toast.success("Registered successfully");
//       navigate("/bussiness-screen");
//     } catch {
//       toast.error("OTP verification failed");
//     }
//   };

//   const handleResendOtp = async () => {
//     await sendOtp(profileData.phone);
//     toast.success("OTP resent successfully");
//   };

//   return (
//     <FormProvider {...methods}>
//       <OtpVerificationSection errors={errors} onResend={handleResendOtp} />

//       <div className="flex justify-end mt-6">
//         <button onClick={handleSubmit(onSubmit)} className="btn-primary">
//           Verify & Register
//         </button>
//       </div>
//     </FormProvider>
//   );
// }
import SectionTitle from "@/components/shared/SectionTitle";
import { PROFILE_STEPS } from "@/constants/stepperData";
import OtpVerificationSection from "@/features/farmer-registration/sections/OtpVerificationSection";
import { otpSchema } from "@/features/farmer-registration/schemas/otpSchema";
import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";
import {
  useOtpVerifyMutation,
  useSendOtpMutation,
} from "@/features/supplier-registration/hooks/useOtpQuery";
import {
  useLoginMutation,
  useProfileMutation,
} from "@/features/supplier-registration/hooks/vendorQueryHooks";
import FormActions from "@/features/supplier-registration/vendorProfileCompletion/components/FormActions";
import { useAuth } from "@/providers/AuthContext";
import { FormProvider } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import StepHeader from "@/features/auth/components/StepHeader";
import { getErrorMessage } from "@/utils/getErrorMessage";

export default function OtpScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUserToken, setUserId } = useAuth();

  const profileData = location.state?.profileData;

  // ❗ Refresh protection
  if (!profileData) {
    navigate("/signup");
    return null;
  }

  const methods = useZodForm(otpSchema);
  const {
    handleSubmit,
    setValue,
    formState: { errors },
  } = methods;

  const { mutateAsync: verifyOtp, isPending: isVerifyingOtp } =
    useOtpVerifyMutation();
  const { mutateAsync: signup, isPending: isSigningUp } = useProfileMutation();
  const { mutateAsync: login, isPending: isLoggingIn } = useLoginMutation();
  const { mutateAsync: sendOtp, isPending: isSendingOtp } =
    useSendOtpMutation();

  const isLoading =
    isVerifyingOtp || isSigningUp || isLoggingIn || isSendingOtp;

  const onSubmit = async ({ otp }) => {
    try {
      const otpRes = await verifyOtp({
        phoneNumber: profileData.phone,
        otp,
      });

      if (!otpRes?.success) {
        toast.error("Invalid OTP");
        return;
      }

      const signupRes = await signup(profileData);
      if (!signupRes?.success) {
        toast.error("Signup failed");
        return;
      }

      const loginRes = await login({
        mobileNumber: profileData.phone,
        password: profileData.password,
      });

      await setUserToken(loginRes.token);
      await setUserId(loginRes.user);

      toast.success("Registered successfully");
      navigate("/bussiness-screen");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const handleResendOtp = async () => {
    await sendOtp(profileData.phone);
    toast.success("OTP resent successfully");
  };

  return (
    <FormProvider {...methods}>
      <div className="w-full">
        <div className="flex items-center">
          <img
            src="/assets/images/ziraat.jpeg"
            alt="ziraat"
            width={80}
            height={80}
          />
        </div>

        <div className="flex justify-center mt-8 -mb-10">
          <SectionTitle title="OTP Verification" centered className="text-xl" />
        </div>
      </div>

      {/* Step Header */}
      <div className="pb-2 mt-16">
        <StepHeader
          activeStep={1}
          labels={PROFILE_STEPS.labels}
          descriptions={PROFILE_STEPS.descriptions}
        />
      </div>

      {/* OTP Form */}
      <OtpVerificationSection
        errors={errors}
        onResend={handleResendOtp}
        setValue={setValue}
      />

      <div className="flex justify-end">
        <div className="w-auto mt-6 mb-4">
          <FormActions
            submitLabel="Verify & Register"
            cancelLabel="Back"
            onCancel={() =>
              navigate("/sign-up", {
                state: { profileData },
                replace: true,
              })
            }
            onSubmit={handleSubmit(onSubmit)}
            loading={isLoading}
            disabled={isLoading}
          />
        </div>
      </div>
    </FormProvider>
  );
}
