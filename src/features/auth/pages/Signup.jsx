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
