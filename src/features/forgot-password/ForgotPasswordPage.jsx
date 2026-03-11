import { useNavigate } from "react-router-dom";
import { Button, CircularProgress } from "@mui/material";
import { FormProvider } from "react-hook-form";
import { toast } from "react-toastify";
import { forgotPasswordSchema } from "@/features/farmer-registration/schemas/authSchemas";
import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";
import FormInput from "@/components/shared/custom-inputs/FormInput";
import { useForgotPassword } from "@/features/supplier-registration/hooks/vendorQueryHooks";

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useForgotPassword();

  const methods = useZodForm(forgotPasswordSchema);
  const { handleSubmit, formState: { errors } } = methods;

  const onSubmit = async (data: any) => {
    try {
      await mutateAsync(data);
      toast.success("OTP sent to your email");
      navigate("/verify-otp", { state: { email: data.email } });
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-white px-4">
      <div className="w-full max-w-md p-6 rounded-xl shadow-sm">
        <h2 className="text-xl font-semibold text-center mb-6">
          Forgot Password
        </h2>

        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <FormInput
              name="email"
              label="Email"
              type="email"
              errors={errors.email?.message}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={isPending}
            >
              {isPending ? <CircularProgress size={24} /> : "Send OTP"}
            </Button>
          </form>
        </FormProvider>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;