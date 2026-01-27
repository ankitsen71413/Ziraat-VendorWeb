import { useEffect } from "react";
import { FormProvider } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import {
  useUpdateProfileMutation,
  useProfileQuery,
} from "../hooks/vendorQueryHooks";

import { useZodForm } from "../hooks/useZodForm";
// import { profileEditSchema } from "../schemas/profileEdit.schema";
import { useAuth } from "@/providers/AuthContext";

import EditProfileSection from "../sections/EditProfileSection";
import FormActions from "../vendorProfileCompletion/components/FormActions";
import { profileSchema } from "../schemas/profileSchema";

export default function EditProfileScreen() {
  const navigate = useNavigate();
  const { userId } = useAuth();

  const { data } = useProfileQuery(userId);

  

  const { mutateAsync: update, isPending } =
    useUpdateProfileMutation();

  const form = useZodForm(profileSchema);
  const {
    setValue,
    handleSubmit,
    formState: { errors },
  } = form;

  useEffect(() => {
    if (!data) return;
    setValue("fullName", data.fullName);
    setValue("email", data.email);
    setValue("age", data.age);
    setValue("phone", data.phone)
    
  }, [data, setValue]);

  const onSubmit = async (val) => {
    try {
     await update({
  id: data.id, // ✅ backend identifier
  
  ...val,
});



      toast.success("Profile updated successfully");
      navigate(-1);
    }catch (err) {
  console.error("UPDATE ERROR 👉", err);

  toast.error(
    err?.response?.data?.message ||
    err?.message ||
    "Update failed"
  );
}
  };

 return (
    <div className="min-h-screen  p-4 sm:p-6 lg:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Page Header */}
        <div className="mb-2">
          <h1 className="text-2xl font-bold text-[var(--color-black)]">
            Edit Profile
          </h1>
          <p className="text-[var(--color-black)] opacity-60 text-sm mt-1">
            Update your personal details and contact information.
          </p>
        </div>

        <FormProvider {...form}>
          
            
            <EditProfileSection errors={errors} />

            {/* Actions - Left Aligned & Responsive */}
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
  );
}
