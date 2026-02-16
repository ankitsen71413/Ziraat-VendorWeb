// import FormStepper from "@/components/shared/FormStepper";
// import SectionTitle from "@/components/shared/SectionTitle";
// import { PROFILE_STEPS } from "@/constants/stepperData";
// import { otpSchema } from "@/features/farmer-registration/schemas/otpSchema";
// import OtpVerificationSection from "@/features/farmer-registration/sections/OtpVerificationSection";
// import ProfileSection from "@/features/farmer-registration/sections/ProfileSection";
// import {
//   useOtpVerifyMutation,
//   useSendOtpMutation,
// } from "@/features/supplier-registration/hooks/useOtpQuery";
// import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";
// import {
//   useCheckUserExists,
//   useLoginMutation,
//   useProfileMutation,
// } from "@/features/supplier-registration/hooks/vendorQueryHooks";
// import { profileSchema } from "@/features/supplier-registration/schemas/profileSchema";
// import FormActions from "@/features/supplier-registration/vendorProfileCompletion/components/FormActions";
// import { useAuth } from "@/providers/AuthContext";
// import { Box } from "@mui/material";
// import { useState } from "react";
// import { FormProvider } from "react-hook-form";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import StepHeader from "../components/StepHeader";
// import { DEFAULT_EMAIL } from "@/constants/constants";
// import { getErrorMessage } from "@/utils/getErrorMessage";

// export default function SignUp() {
//   const [step, setStep] = useState(0);
//   const [profileData, setProfileData] = useState(null);

//   const navigate = useNavigate();
//   const { setUserToken, setUserId } = useAuth();

//   const stepSchemas = [profileSchema, otpSchema];
//   const methods = useZodForm(stepSchemas[step]);

//   const {
//     handleSubmit,
//     formState: { errors },
//   } = methods;

//   const { labels, descriptions } = PROFILE_STEPS;

//   const { mutateAsync: verifyUserExists, isPending: isCheckingUser } =
//     useCheckUserExists();

//   const { mutateAsync: sendOtp, isPending: isSendingOtp } =
//     useSendOtpMutation();

//   const { mutateAsync: verifyOtp, isPending: isVerifyingOtp } =
//     useOtpVerifyMutation();

//   const { mutateAsync: signup, isPending: isSigningUp } = useProfileMutation();

//   const { mutateAsync: login, isPending: isLoggingIn } = useLoginMutation();
//   const isLoading =
//     isCheckingUser ||
//     isSendingOtp ||
//     isVerifyingOtp ||
//     isSigningUp ||
//     isLoggingIn;

//   const sendOtpHandler = async (phone) => {
//     try {
//       const otpRes = await sendOtp(phone);

//       if (!otpRes?.success) {
//         throw new Error(otpRes?.message || "Failed to send OTP");
//       }

//       return otpRes;
//     } catch (error) {
//       throw error;
//     }
//   };

//   const onSubmit = async (data) => {
//     const normalizedData = {
//       ...data,
//       email: data.email?.trim() || `${data.phone}@ziraat.codestrix.com`,
//     };

//     try {
//       /* ================= STEP 0 ================= */
//       if (step === 0) {
//         const existsRes = await verifyUserExists({
//           phone: normalizedData.phone,
//           email: normalizedData.email,
//         });
//         console.log(existsRes, "exists res....");

//         if (!existsRes?.success) {
//           toast.error(existsRes?.message || "User verification failed");
//           return;
//         }

//         await sendOtpHandler(normalizedData.phone);

//         setProfileData(normalizedData);
//         setStep(1);
//         toast.success("OTP sent successfully");
//       }

//       /* ================= STEP 1 ================= */
//       if (step === 1) {
//         try {
//           const otpVerifyRes = await verifyOtp({
//             phoneNumber: profileData.phone,
//             otp: data.otp,
//           });

//           if (!otpVerifyRes?.success) {
//             toast.error(otpVerifyRes?.message || "Invalid OTP");
//             return;
//           }

//           const signupRes = await signup(profileData);
//           if (!signupRes?.success) {
//             toast.error(signupRes?.message || "Signup failed");
//             return;
//           }

//           const loginRes = await login({
//             mobileNumber: profileData.phone,
//             password: profileData.password,
//           });

//           if (!loginRes?.success) {
//             toast.error(loginRes?.message || "Login failed");
//             return;
//           }

//           await setUserToken(loginRes.token);
//           await setUserId(loginRes.user);

//           toast.success("Registered successfully");
//           navigate("/bussiness-screen");
//         } catch (error) {
//           // 🔥 THIS is the missing part
//           toast.error(error?.response?.data?.message || "Invalid OTP");
//         }
//       }
//     } catch (error) {
//       toast.error(getErrorMessage(error));
//     }
//   };

//   const handleResendOtp = async () => {
//     if (!profileData?.phone) {
//       toast.error("Phone number not found");
//       return;
//     }

//     try {
//       await sendOtpHandler(profileData.phone);

//       console.log(profileData?.phone);

//       toast.success("OTP resent successfully");
//     } catch (error) {
//       toast.error(getErrorMessage(error, "Failed to resend OTP"));
//     }
//   };

//   return (
//     <FormProvider {...methods}>
//       {/* <Box component="form" onSubmit={handleSubmit(onSubmit)} mb={3}> */}
//       <div className="w-full">
//         <div className="flex items-center">
//           <img
//             src="/assets/images/ziraat.jpeg"
//             alt="ziraat"
//             width={80}
//             height={80}
//           />
//         </div>

//         {step == 0 && (
//           <div className="flex justify-center mt-8 -mb-10">
//             <SectionTitle title="Sign Up for Ziraat" centered />
//           </div>
//         )}
//       </div>

//       {/* <FormStepper activeStep={step} steps={labels} /> */}
//       <div className=" pb-2 mt-16">
//         <StepHeader
//           activeStep={step}
//           labels={labels}
//           descriptions={descriptions}
//         />
//       </div>

//       {step === 0 && <ProfileSection errors={errors} />}
//       {step === 1 && (
//         <OtpVerificationSection errors={errors} onResend={handleResendOtp} />
//       )}

//       <div className="flex justify-end">
//         <div className="w-auto mt-6 mb-4">
//           <FormActions
//             submitLabel={step === 0 ? "Send OTP" : "Verify & Register"}
//             cancelLabel="Cancel"
//             onCancel={() => navigate(-1)}
//             onSubmit={handleSubmit(onSubmit)}
//             loading={isLoading}
//             disabled={isLoading}
//           />
//         </div>
//       </div>
//       {/* </Box> */}
//     </FormProvider>
//   );
// }
import SectionTitle from "@/components/shared/SectionTitle";
import { PROFILE_STEPS } from "@/constants/stepperData";
import ProfileSection from "@/features/farmer-registration/sections/ProfileSection";
import { useSendOtpMutation } from "@/features/supplier-registration/hooks/useOtpQuery";
import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";
import { useCheckUserExists } from "@/features/supplier-registration/hooks/vendorQueryHooks";
import { profileSchema } from "@/features/supplier-registration/schemas/profileSchema";
import FormActions from "@/features/supplier-registration/vendorProfileCompletion/components/FormActions";
import { FormProvider } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import StepHeader from "../components/StepHeader";
import { getErrorMessage } from "@/utils/getErrorMessage";
import { useEffect } from "react";

export default function SignUp() {
  const navigate = useNavigate();
  const location = useLocation();

  const methods = useZodForm(profileSchema);
  const {
    handleSubmit,
    formState: { errors },
    reset,
  } = methods;

  // useEffect(() => {
  //   if (location.state?.profileData) {
  //     reset(location.state.profileData);
  //   }
  // }, [location.state, reset]);
  useEffect(() => {
    if (location.state?.profileData) {
      const data = { ...location.state.profileData };

      // check if email is auto-generated
      if (data.email?.endsWith("@ziraat.codestrix.com")) {
        const phoneFromEmail = data.email.split("@")[0];

        // optional safety check: ensure matches phone
        if (phoneFromEmail === data.phone) {
          data.email = ""; // remove prefill email
        }
      }

      reset(data);
    }
  }, [location.state, reset]);

  const { labels, descriptions } = PROFILE_STEPS;

  const { mutateAsync: verifyUserExists, isPending: isCheckingUser } =
    useCheckUserExists();

  const { mutateAsync: sendOtp, isPending: isSendingOtp } =
    useSendOtpMutation();

  const isLoading = isCheckingUser || isSendingOtp;

  const onSubmit = async (data) => {
    const normalizedData = {
      ...data,
      email: data.email?.trim() || `${data.phone}@ziraat.codestrix.com`,
    };

    try {
      const existsRes = await verifyUserExists({
        phone: normalizedData.phone,
        email: normalizedData.email,
      });

      if (!existsRes?.success) {
        toast.error(existsRes?.message || "User verification failed");
        return;
      }

      await sendOtp(normalizedData.phone);

      toast.success("OTP sent successfully");

      navigate("/sign-up/otp", {
        state: { profileData: normalizedData },
      });
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <FormProvider {...methods}>
      {/* Logo */}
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
          <SectionTitle
            title="Sign Up for Ziraat"
            centered
            className="text-xl"
          />
        </div>
      </div>

      {/* Step Header */}
      <div className="pb-2 mt-16">
        <StepHeader
          activeStep={0}
          labels={labels}
          descriptions={descriptions}
        />
      </div>

      {/* Profile Form */}
      <ProfileSection errors={errors} />

      {/* Actions */}
      <div className="flex justify-end">
        <div className="w-auto mt-6 mb-4">
          <FormActions
            submitLabel="Send OTP"
            cancelLabel="Cancel"
            onCancel={() => navigate("/login")}
            onSubmit={handleSubmit(onSubmit)}
            loading={isLoading}
            disabled={isLoading}
          />
        </div>
      </div>
    </FormProvider>
  );
}
