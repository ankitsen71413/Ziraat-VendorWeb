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
import Spinner from "@/components/ui/Spinner";

export default function EditProfileScreen() {
  const navigate = useNavigate();
  const { userId } = useAuth();

  const { data } = useProfileQuery(userId);

  const { mutateAsync: update, isPending } = useUpdateProfileMutation();

  const form = useZodForm(profileUpdateSchema);

  const {
    setValue,
    handleSubmit,
    formState: { errors },
  } = form;

  useEffect(() => {
    if (!data) return;
    setValue("fullName", data.fullName);
    if (data.email && !/(?:@|\.)cod(?:e?s?)trix\.com$/i.test(data.email)) {
      setValue("email", data.email);
    } else {
      setValue("email", "");
    }

    setValue("age", data.age ? String(data.age) : "");
    setValue("phone", data.phone);
    setValue("gender", data.gender);
    setValue("profilePic", data.profilePic);
  }, [data, setValue]);

  const onSubmit = async (val) => {
    if (!data?.id) {
      return;
    }

    try {
      const payload = {
        id: data.id,
        fullName: val.fullName,
        email: val.email?.trim() || "",
        phone: val.phone,
        age: val.age,
        gender: val.gender,
        profilePic: val.profilePic || data.profilePic,
      };

      console.log("Sending Payload:", payload);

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

  // if (!data) return <div>Loading...</div>; // Optional: Add a loading state
  // if (isPending) return <Spinner />;

  return (
    <ContentWrapper compactScreen>
      <div className="sm:p-6 lg:p-8">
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
