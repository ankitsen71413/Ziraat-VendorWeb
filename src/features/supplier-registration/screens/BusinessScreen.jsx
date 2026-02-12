// BusinessScreen.jsx
import { useEffect, useState } from "react";
import { FormProvider } from "react-hook-form";

import {
  useLoginMutation,
  useVendorProfileMutation,
  useVendorProfileQuery,
  useVendorProfileUpdateMutation,
} from "../hooks/vendorQueryHooks";

import BusinessSection from "../sections/BusinessSection";
import { useZodForm } from "../hooks/useZodForm";
import { businessInformationSchema } from "../schemas/business.schema";
import { toast } from "react-toastify";
import { useAuth } from "@/providers/AuthContext";
import FormActions from "../vendorProfileCompletion/components/FormActions";
import { useNavigate } from "react-router-dom";
import ReloginPopup from "@/features/vendor/components/ReloginPopup";

export default function BusinessScreen() {
  const {
    setVendorToken,
    setVendorId,
    logoutUser,
    setRoleMode,
    setVendorProfileId,
    userId,
    logoutAll,
  } = useAuth();

  const { data } = useVendorProfileQuery(userId);
  const { mutateAsync: save, isPending: isSaving } = useVendorProfileMutation();
  const { mutateAsync: loginMutate, isPending } = useLoginMutation();
  const [showReloginPopup, setShowReloginPopup] = useState(false);

  const { mutateAsync: update, isPending: isUpdating } =
    useVendorProfileUpdateMutation();

  const form = useZodForm(businessInformationSchema);

  const navigate = useNavigate();
  const {
    setValue,
    handleSubmit,
    formState: { errors },
    control,
  } = form;

  useEffect(() => {
    if (!data) return;

    Object.entries(data).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        setValue(key, value);
      }
    });
  }, [data, setValue]);
  const onSubmit = async (val) => {
    try {
      if (data) {
        const payload = { id: data.id, ...val, userId };
        await update(payload);
        toast.success("Profile Updated");
        navigate("/login");
        return;
      }

      const payload = { userId, ...val };
      await save(payload);

      setShowReloginPopup(true);
    } catch (err) {
      toast.error("Something went wrong");
      console.error(err);
    }
  };

  // const onSubmit = async (val) => {
  //   try {
  //     if (data) {
  //       const payload = { id: data.id, ...val, userId };
  //       await update(payload);
  //       toast.success("Profile Updated");
  //     } else {
  //       const payload = { userId, ...val };
  //       const res = await save(payload);
  //       setShowReloginPopup(true);
  //       // console.log(res, "res from business profile...");

  //       // // setVendorProfileId(res.id);
  //       // toast.success("Now you become a vendor you need to login again");
  //       // logoutUser();
  //     }
  //     navigate("/login");
  //   } catch (err) {
  //     toast.error("Something went wrong");
  //     console.error(err);
  //   }
  // };

  const handleConfirmRelogin = () => {
    setShowReloginPopup(false);
    logoutUser();
    navigate("/login");
  };

  //   try {
  //     // 🔄 UPDATE EXISTING SUPPLIER
  //     if (data) {
  //       const payload = { id: data.id, ...val, userId };
  //       await update(payload);

  //       toast.success("Profile Updated");
  //       navigate("/supplier-profile");
  //       return;
  //     }

  //     // 🆕 CREATE SUPPLIER / BUSINESS
  //     const payload = { userId, ...val };
  //     const res = await save(payload);
  //     console.log(res, "res from business registration");

  //     if (!res?.success || !res?.token) {
  //       toast.error(res?.message || "Supplier registration failed");
  //       return;
  //     }

  //     /**
  //      * ✅ STEP 1: Store vendor auth FIRST
  //      */
  //     setVendorToken(res.token);
  //     setVendorId(res.user); // vendor id
  //     setVendorProfileId(res.id); // vendor profile id
  //     setRoleMode("vendor");

  //     /**
  //      * ❌ STEP 2: Logout user (remove user_token)
  //      */
  //     logoutUser();

  //     toast.success("Supplier registration successful");

  //     const loginRes = await loginMutate({
  //       // email: data.email,
  //       mobileNumber: data.phone,
  //       password: data.password,
  //     });

  //     console.log(loginRes, "res");

  //     if (!loginRes?.success || !loginRes?.token) {
  //       toast.error(loginRes?.message || "Login failed");
  //       return;
  //     }

  //     await setUserToken(loginRes.token);
  //     await setUserId(loginRes.user);
  //     navigate("/"); // vendor dashboard
  //   } catch (err) {
  //     toast.error(err?.response?.data?.message || "Something went wrong");
  //     console.error(err);
  //   }
  // };

  return (
    <div className="min-h-screen  p-4 sm:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="mb-8">
          <h1 className="text-2xl  text-[var(--color-black)]">
            Business Profile
          </h1>
          <p className="text-[var(--color-black)] opacity-60 text-sm mt-1">
            Manage your shop details and location information.
          </p>
        </div>

        <FormProvider {...form}>
          <BusinessSection errors={errors} control={control} data={data} />

          <div className="flex justify-end">
            <div className="w-full sm:w-auto">
              <FormActions
                cancelLabel="Cancel"
                onCancel={() => {
                  logoutAll();
                  navigate("/login");
                }}
                submitLabel={data ? "Update Profile" : "Save & Continue"}
                disabled={isSaving || isUpdating}
                loading={isSaving || isUpdating}
                onSubmit={handleSubmit(onSubmit)}
              />
            </div>
          </div>
        </FormProvider>
        <ReloginPopup
          open={showReloginPopup}
          onConfirm={handleConfirmRelogin}
        />
      </div>
    </div>
  );
}
