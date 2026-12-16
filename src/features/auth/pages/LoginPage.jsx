import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { toast } from "react-toastify";
import {
  Button,
  Divider,
  Tabs,
  Tab,
  Box,
  CircularProgress,
} from "@mui/material";
import { FormProvider } from "react-hook-form";
import {
  phoneLoginSchema,
  emailLoginSchema,
} from "@/features/farmer-registration/schemas/authSchemas";
import FormInput from "../../../components/shared/custom-inputs/FormInput";

import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";
import { useLoginMutation } from "@/features/supplier-registration/hooks/vendorQueryHooks";
import { useAuth } from "@/providers/AuthContext";
import FormActions from "@/features/supplier-registration/vendorProfileCompletion/components/FormActions";
import ContentWrapper from "@/components/shared/ContentWrapper";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";

const LoginPage = () => {
  const navigate = useNavigate();

  const {
    setUserToken,
    setUserId,
    setVendorToken,
    setVendorId,
    logoutUser,
    setRoleMode,
  } = useAuth();

  const [redirect, setRedirect] = useState(false);
  const [tab, setTab] = useState(0);

  const { mutateAsync: loginMutate, isPending } = useLoginMutation();

  const schema = tab === 0 ? phoneLoginSchema : emailLoginSchema;

  const methods = useZodForm(schema);

  const {
    handleSubmit,
    formState: { errors },
  } = methods;

  // const onSubmit = async (data) => {
  //   console.log(data, "data");

  //   try {
  //     const loginRes = await loginMutate({
  //       // email: data.email,
  //       mobileNumber: data.phone,
  //       password: data.password,
  //     });

  //     console.log(loginRes, "res from login ...");

  //     if (!loginRes?.success || !loginRes?.token) {
  //       toast.error(loginRes?.message || "Login failed");
  //       return;
  //     }

  //     await setUserToken(loginRes.token);
  //     await setUserId(loginRes.user);

  //     toast.success("Logged in Successfully");
  //     navigate("/");
  //   } catch (error) {
  //     const backendError =
  //       error?.response?.data?.[0]?.description ||
  //       error?.response?.data?.message ||
  //       "Something went wrong";

  //     toast.error(backendError);
  //   }
  // };
  const onSubmit = async (data) => {
    try {
      const loginRes = await loginMutate({
        mobileNumber: data.phone,
        password: data.password,
      });

      console.log(loginRes, "res from login ...");

      if (!loginRes?.success || !loginRes?.token) {
        toast.error(loginRes?.message || "Login failed");
        return;
      }

      /**
       * 🔒 ROLE CHECK — only allow users who have the "vendor" role in
       * (must be a vendor to log in here; customer-only accounts are rejected)
       */
      const roles = loginRes.roles || [];
      const isVendor = roles.includes("vendor");

      if (!isVendor) {
        toast.error("Invalid credentials");
        return;
      }

      /**
       * 🏪 VENDOR LOGIN
       */
      // remove user session first
      logoutUser();

      setVendorToken(loginRes.token);
      setVendorId(loginRes.vendorId ?? null);
      setUserId(loginRes.user);
      setRoleMode("vendor");

      if (!loginRes.vendorId) {
        toast.info("Please complete your business details to continue.");
        navigate("/bussiness-screen", { replace: true });
        return;
      }

      toast.success("Vendor logged in successfully");
      navigate("/");
    } catch (error) {
      const backendError =
        error?.response?.data?.[0]?.description ||
        error?.response?.data?.message ||
        "Something went wrong";

      toast.error(backendError);
    }
  };

  const handleGoogleLogin = async (credential) => {
    const response = { success: true, message: "Google login successful!" };
    if (response.success) {
      localStorage.setItem("token", "fake-google-token-12345");
      toast.success(response.message);
      navigate("/home");
      setRedirect(true);
    } else {
      toast.error(response.message);
    }
  };

  if (redirect) return <Navigate to="/home" replace />;

  return (
    <ContentWrapper>
      <div
        className="
    fixed inset-0
    flex items-center justify-center
    bg-[var(--color-white)]
    overflow-y-auto
  "
      >
        <div
          className="
      w-full max-w-md
      mx-0
      rounded-xl
      bg-[var(--color-white)]
      p-3
    "
        >
          {/* Logo */}
          <div className="flex items-center justify-center mb-4">
            <img
              src="/assets/images/ziraat.jpeg"
              alt="ziraat"
              width={100}
              height={100}
            />
          </div>

          {/* Title */}
          <h1
            className="text-xl my-4 text-center font-medium"
            style={{ color: "var(--color-black)" }}
          >
            Log in to your account
          </h1>

          <Box className="mt-6">
            <FormProvider {...methods}>
              <div className="flex flex-col gap-4">
                <FormPhoneInput
                  name="phone"
                  label="Phone number"
                  required
                  type="phone"
                  errors={errors.phone?.message}
                />

                <FormPhoneInput
                  name="password"
                  label="Password"
                  type="password"
                  errors={errors.password?.message}
                  required
                />
                <div className="flex justify-end">
                  <Link
                    to="/forgot-password"
                    className="text-sm "
                    style={{ color: "var(--color-primary)" }}
                  >
                    Forgot Password?
                  </Link>{" "}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="button"
                disabled={isPending}
                onClick={handleSubmit(onSubmit)}
                className="
            w-full mt-6
            py-3
            rounded-xl
            font-medium
            transition
            disabled:opacity-60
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
                  "Continue"
                )}
              </button>
            </FormProvider>
          </Box>

          {/* Divider */}
          <Divider
            sx={{
              my: 4,
              color: "var(--color-black)",
              "&::before, &::after": {
                borderColor: "var(--color-black)",
              },
            }}
          >
            or
          </Divider>

          {/* Google Login (disabled visually) */}
          <div className="relative">
            {/* <div className="pointer-events-none opacity-50">
              <GoogleLogin
                onSuccess={(cred) => handleGoogleLogin(cred.credential)}
                onError={() => console.log("Login failed")}
                text="continue_with"
                width="100%"
              />
            </div> */}

            <div className="absolute inset-0 cursor-not-allowed" />
          </div>

          {/* Footer */}
          <p
            className="mt-6 text-center text-sm"
            style={{ color: "var(--color-black)" }}
          >
            Don’t have an account?{" "}
            <Link
              to="/sign-up"
              className="font-semi-bold underline"
              style={{ color: "var(--color-black)" }}
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </ContentWrapper>
  );
};

export default LoginPage;
