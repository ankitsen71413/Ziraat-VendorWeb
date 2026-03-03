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
       * 🏪 VENDOR LOGIN
       */
      if (loginRes.vendorId !== null) {
        // remove user session first
        logoutUser();

        setVendorToken(loginRes.token);
        setVendorId(loginRes.vendorId);
        setUserId(loginRes.user);
        setRoleMode("vendor");

        toast.success("Vendor logged in successfully");
        navigate("/");
        return;
      }

      /**
       * 👨‍🌾 USER LOGIN
       */
      setUserToken(loginRes.token);
      setUserId(loginRes.user);
      setRoleMode("user");

      toast.success("Logged in Successfully");
      navigate("/bussiness-screen");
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
    <div className="fixed inset-0 flex items-center justify-center px-4 bg-[var(--color-white)]">
      <div className="w-full max-w-md rounded-xl p-6 overflow-y-auto">
        <div className="flex items-center justify-center">
          <img
            src="/assets/images/ziraat.jpeg"
            alt="ziraat"
            width={80}
            height={80}
          />
        </div>

        <h1
          className="text-xl font-semibold  my-4 text-center"
          style={{ color: "var(--color-black)" }}
        >
          Log in to your account
        </h1>

        {/* <Tabs
          value={tab}
          onChange={(e, val) => setTab(val)}
          textColor="primary"
          indicatorColor="primary"
          centered
        >
          <Tab label="Phone" />
          <Tab label="Email" />
        </Tabs> */}

        <Box className="mt-6">
          <FormProvider {...methods}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-4"
            >
              {tab === 0 ? (
                <>
                  <FormInput
                    name="phone"
                    label="Phone number"
                    type="tel"
                    errors={errors.phone?.message}
                  />
                  <FormInput
                    name="password"
                    label="Password"
                    type="password"
                    errors={errors.password?.message}
                  />
                </>
              ) : (
                <>
                  <FormInput
                    name="email"
                    label="Email"
                    type="email"
                    errors={errors.email?.message}
                  />
                  <FormInput
                    name="password"
                    label="Password"
                    type="password"
                    errors={errors.password?.message}
                  />
                </>
                
              )}
<div className="flex justify-end -mt-2">
  <Link
    to="/forgot-password"
    style={{
      fontSize: "12px",
      textDecoration: "underline",
      color: "var(--color-primary)",
      fontWeight: "500",
    }}
  >
    Forgot Password?
  </Link>
</div>
              <Button
                fullWidth
                type="submit"
                variant="contained"
                disabled={isPending}
                sx={{
                  backgroundColor: "var(--color-primary)",
                  "&:hover": { backgroundColor: "var(--color-primary-hover)" },
                  textTransform: "none",
                  fontWeight: "540",
                  borderRadius: "12px",
                  py: 1.5,
                  color: "var(--color-white)",
                }}
              >
                {isPending ? (
                  <CircularProgress size={24} sx={{ color: "white" }} />
                ) : (
                  "Continue"
                )}
              </Button>
            </form>
          </FormProvider>
        </Box>

        <Divider
          sx={{
            my: 4,
            color: "var(--color-black)",
            "&::before, &::after": { borderColor: "var(--color-black)" },
          }}
        >
          or
        </Divider>

        <div className="flex flex-col gap-3">
          <GoogleLogin
            onSuccess={(cred) => handleGoogleLogin(cred.credential)}
            onError={() => console.log("Login failed")}
            text="continue_with"
            width="100%"
          />
        </div>

        <p
          className="mt-6 text-center text-sm"
          style={{ color: "var(--color-black)" }}
        >
          Don’t have an account?{" "}
          <Link
            to="/sign-up"
            style={{
              fontWeight: "540",
              textDecoration: "underline",
              color: "var(--color-black)",
            }}
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
