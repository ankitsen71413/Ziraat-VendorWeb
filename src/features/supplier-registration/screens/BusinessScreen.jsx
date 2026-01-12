// BusinessScreen.jsx
import { useEffect } from "react";
import { FormProvider } from "react-hook-form";




import {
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

export default function BusinessScreen() {
  const { setVendorProfileId, userId } = useAuth();

  const { data } = useVendorProfileQuery(userId);
  const { mutateAsync: save, isPending: isSaving } =
    useVendorProfileMutation();
  const { mutateAsync: update, isPending: isUpdating } =
    useVendorProfileUpdateMutation();

  const form = useZodForm(businessInformationSchema);
  
  const navigate = useNavigate();
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
    control,
  } = form;
  console.log(errors, "bus scheme");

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
      } else {
        const payload = { userId, ...val };
        const res = await save(payload);

        setVendorProfileId(res.id);
        toast.success("Supplier registration successful");
      }

      // router.replace(ROUTES.AUTH.VENDOR_PROFILE);
    } catch (err) {
      toast.error("Something went wrong");
      console.error(err);
    }
  };

  return (
   

      <FormProvider {...form}>
        <BusinessSection
          errors={errors}
          control={control}
          data={data}
          register={register}
        />

        <FormActions
          cancelLabel="Cancel"
          onCancel={() => navigate(-1)}
          submitLabel={data ? "Update" : "Submit"}
          onSubmit={handleSubmit(onSubmit)}
          disabled={isSaving || isUpdating}
          loading={isSaving || isUpdating}
        />
      </FormProvider>
  );
}
