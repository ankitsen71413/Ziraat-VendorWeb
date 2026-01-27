import React, { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box } from "@mui/material";
import SectionTitle from "@/components/shared/SectionTitle";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import OtpVerificationSection from "../farmer-registration/sections/OtpVerificationSection";
import FormNavigation from "../orchard-registration/components/FormNavigation";
import { BUSINESS_INFORMATION_FIELDS } from "@/constants/supplierFormSteps";
import { OTP_FIELDS } from "@/constants/profileFields";
import { useSupplier } from "@/providers/SupplierProvider";
import ContentWrapper from "@/components/shared/ContentWrapper";
import FormStepper from "@/components/shared/FormStepper";
import StepHeader from "../auth/components/StepHeader";
import { SUPPLIER_STEPS } from "@/constants/stepperData";
import BusinessSection from "./sections/BusinessSection";
import { businessInformationSchema } from "./schemas/business.schema";
import {
  useCheckUserExists,
  useLoginMutation,
  useProfileMutation,
} from "./hooks/vendorQueryHooks";
import { useOtpVerifyMutation, useSendOtpMutation } from "@/features/supplier-registration/hooks/useOtpQuery";
import { useZodForm } from "./hooks/useZodForm";
import SignUpPage from "../farmer-registration/SignUpPage";
import { profileSchema } from "./schemas/profileSchema";
import { setItemsInLocalStorage } from "@/utils/localStorage";
import FormActions from "./vendorProfileCompletion/components/FormActions";
import { useAuth } from "@/providers/AuthContext";
import { otpSchema } from "./schemas/otp.schema";
import { useFileUploadMutation } from "./hooks/useFileUpload";

export default function SupplierRegistration({data,isSaving,isUpdating}) {

  const [step, setStep] = useState(0);
    const [profileData, setProfileData] = useState(null);
   const {setUserToken, setUserId} =useAuth()
  

  const stepSchemas = [profileSchema, otpSchema];

  const methods = useZodForm(stepSchemas[step]);

  const {
    handleSubmit,

    formState: { errors },
  } = methods;

  console.log(errors, "errors in sp");

  const { mutateAsync: signupMutate, isPending: isSignupPending } =
    useProfileMutation();

  const { mutateAsync: verifyOtpMutate, isPending: isOtpPending } =
    useOtpVerifyMutation();

  const { mutateAsync: loginMutate } = useLoginMutation();

  const { mutateAsync: verifyUserExists, isPending: isUserExistsPending } =
    useCheckUserExists();


  const { mutateAsync: sendOtpMutate, isPending: isSendingOtp } =
    useSendOtpMutation();

     
      
    

  const { labels, descriptions } = SUPPLIER_STEPS || {};

  const navigate = useNavigate();

  const { setBusinessComplete, setOtpComplete } = useSupplier();

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  const onSubmit = async (data) => {

    console.log("🔥 onSubmit CALLED");
  console.log("📦 Form Data:", data);

   if (step === 0) {
  try {
    const existsRes = await verifyUserExists({
      phone: data.phone,
      email: data.email,
    });

    if (!existsRes?.success) {
      toast.error(existsRes.message);
      return;
    }

    const otpRes = await sendOtpMutate(data.phone);
    if (!otpRes?.success) {
      toast.error(otpRes?.message || "Failed to send OTP");
      return;
    }

    setProfileData(data);   // save AFTER success
    nextStep();            // move to OTP

  } catch (error) {
    toast.error("Something went wrong");
  }
}


    if (step === 1) {
      try {
        const otpRes = await verifyOtpMutate({
          phoneNumber: profileData.phone,
          otp: data.otp,
        });

        if (
          !otpRes?.success &&
          otpRes?.message !== "OTP verified successfully."
        ) {
          toast.error(otpRes?.message || "Invalid OTP");
          return;
        }

        const signupRes = await signupMutate(profileData);
        if (!signupRes?.success) {
          toast.error(signupRes?.message || "Signup failed");
          return;
        }

        const loginRes = await loginMutate({
          mobileNumber: profileData.phone,
          password: profileData.password,
        });

        if (!loginRes?.success || !loginRes?.token) {
             toast.error(loginRes?.message || "Login failed");
             return;
           }
       
       
       
           await setUserToken(loginRes.token);
           await setUserId(loginRes.user);

        navigate("/home");
        toast.success("Logged in Successfully");

      } catch (error) {
        const backendError =
          error?.response?.data?.[0]?.description ||
          error?.response?.data?.message ||
          "Something went wrong";
        toast.error(backendError);
      }
    }
  };

  // const onSubmit = async (data) => {
  //   console.log(data,"mera data");
    
  //   if (step < stepSchemas.length - 1) {
  //     nextStep();
  //     return;
  //   }

  //   // const valid = await trigger();
  //   // if (!valid) return;

  //   setBusinessComplete();
  //   setOtpComplete();
  //   setItemsInLocalStorage("token", "fakeSupplierToken");

  //   toast.success("Business and OTP completed!");
  //   navigate("/");
  // };

  return (
    <ContentWrapper compactScreen>
      <div className="mt-10 lg:mt-36 md:mt-20">
        <div className="flex flex-col lg:flex-row w-full overflow-hidden ">
          <div className="w-full flex flex-col justify-center ">
            <div className="flex justify-center space-x-4 mb-6 sm:mb-8">
              <div className={`  ${step === 0 ? "" : ""}`}></div>
              <div className={` ${step === 1 ? "" : ""}`}></div>
            </div>

            <Box className="rounded-2xl">
              <FormProvider {...methods}>
                {/* <form onSubmit={methods.handleSubmit(onSubmit)}> */}
                  {step === 0 && (
                    <SignUpPage errors={errors} />
                  )}

                  {step === 1 && (
                    <OtpVerificationSection errors={errors}  />
                  )}


                   <FormProvider {...methods}>
                    {/* <form onSubmit={handleSubmit(onSubmit)} > */}
                  
                     
                      <FormActions
                        cancelLabel="Cancel"
                        onCancel={() => navigate(-1)}
                        submitLabel={data ? "Update" : "Submit"}
                        disabled={isSaving || isUpdating}
                        loading={isSaving || isUpdating}
                        onSubmit={handleSubmit(onSubmit)}
                      />
                  
                    {/* </form> */}
                  </FormProvider>

                  {/* <FormNavigation
                  nextStep={handleSubmit(onSubmit)}
                    step={step}
                    totalSteps={stepSchemas.length}
                    prevStep={prevStep}
                  /> */}
                {/* </form> */}
              </FormProvider>
            </Box>
          </div>
        </div>
      </div>
    </ContentWrapper>
  );
}
