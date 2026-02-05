import { useEffect } from "react";
import { FormProvider } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import {
  useUpdateProfileMutation,
  useProfileQuery,
} from "../hooks/vendorQueryHooks";

import { useZodForm } from "../hooks/useZodForm";
import { useAuth } from "@/providers/AuthContext";

import EditProfileSection from "../sections/EditProfileSection";
import FormActions from "../vendorProfileCompletion/components/FormActions";
import { profileUpdateSchema } from "../schemas/editProfile.schema";
import ContentWrapper from "@/components/shared/ContentWrapper";

// ❌ REMOVED: import { Schema } from "@mui/icons-material"; (This was causing your weird log)

export default function EditProfileScreen() {
  const navigate = useNavigate();
  const { userId } = useAuth();

  const { data } = useProfileQuery(userId);

  const { mutateAsync: update, isPending } = useUpdateProfileMutation();

  const form = useZodForm(profileUpdateSchema);

  // ❌ REMOVED: console.log(Schema, "scmeghjk");

  const {
    setValue,
    handleSubmit,
    formState: { errors },
  } = form;

  // ✅ FIX 1: Populate ALL fields found in your schema/payload
  useEffect(() => {
    if (!data) return;
    setValue("fullName", data.fullName);
    if (!data.email.endsWith("@ziraat.codestrix.com")) {
      setValue("email", data.email);
    }

    setValue("age", data.age ? String(data.age) : ""); // Ensure age is handled as string/number correctly based on schema
    setValue("phone", data.phone);

    // You were missing these in your original code,
    // so submitting would have sent them as 'undefined'
    setValue("gender", data.gender);
    setValue("profilePic", data.profilePic);
  }, [data, setValue]);

  const onSubmit = async (val) => {
    // ✅ FIX 2: Guard clause to ensure 'data' exists before accessing 'data.id'
    if (!data?.id) {
      toast.error("User data not loaded");
      return;
    }

    try {
      const payload = {
        id: data.id,
        fullName: val.fullName,
        email:
          val.email?.trim() || // use user input if available
          (data.email && data.email !== "ziraat.codestrix.com"
            ? data.email.trim() // use backend email if valid
            : data.phone
              ? `${data.phone}@ziraat.codestrix.com` // fallback using phone
              : ""), // fallback empty if phone missing
        phone: val.phone,
        age: val.age,
        gender: val.gender,
        // ✅ FIX 3: Fallback. If form value is empty/undefined, keep the existing picture
        profilePic: val.profilePic || data.profilePic,
      };

      console.log("Sending Payload:", payload); // Debugging: Check the actual data being sent

      await update(payload);

      toast.success("Profile updated successfully");
      navigate(-1);
    } catch (err) {
      console.error("UPDATE ERROR 👉", err);
      toast.error(
        err?.response?.data?.message || err?.message || "Update failed",
      );
    }
  };

  if (!data) return <div>Loading...</div>; // Optional: Add a loading state

  return (
    <ContentWrapper compactScreen>
      <div className="min-h-screen sm:p-6 lg:p-8">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Page Header */}
          <div className="mb-2">
            <h1 className="text-2xl  text-[var(--color-black)]">
              Edit Profile
            </h1>
            <p className="text-[var(--color-black)] opacity-60 text-sm mt-1">
              Update your personal details and contact information.
            </p>
          </div>

          <FormProvider {...form}>
            <EditProfileSection errors={errors} />

            {/* Actions */}
            <div className="flex justify-end">
              <div className="w-full sm:w-auto">
                <FormActions
                  cancelLabel="Cancel"
                  onCancel={() => navigate(-1)}
                  submitLabel="Update Profile"
                  loading={isPending}
                  disabled={isPending}
                  onSubmit={handleSubmit(onSubmit)}
                />
              </div>
            </div>
          </FormProvider>
        </div>
      </div>
    </ContentWrapper>
  );
}
