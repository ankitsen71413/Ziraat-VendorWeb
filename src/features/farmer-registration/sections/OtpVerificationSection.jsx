import { ShieldCheck, Timer } from "lucide-react";
import CustomButton from "@/components/ui/CustomButton";
import FormInput from "@/components/shared/custom-inputs/FormInput";

export default function OtpVerificationSection({ register, errors, onResend }) {
  return (
    <div className="flex flex-col items-center justify-center py-8 animate-in zoom-in-95 duration-300">
      <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6">
        <ShieldCheck size={32} />
      </div>

      <div className="text-center max-w-sm mb-10">
        <h3 className="text-xl font-bold text-gray-900">Security Verification</h3>
        <p className="text-gray-500 mt-2">
          We've sent a 6-digit code to your mobile number.
        </p>
      </div>

      <div className="w-full max-w-xs space-y-6">
        <FormInput
          name="otp"
          label="Verification Code"
          type="text"
          placeholder="000000"
          className="text-center text-2xl tracking-widest"
          register={register}
          errors={errors.otp?.message}
        />

        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-amber-600 font-medium bg-amber-50 px-4 py-1.5 rounded-full">
            <Timer size={14} />
            Expires in 05:00
          </div>
          
          <button 
            type="button"
            onClick={onResend}
            className="text-sm font-semibold text-green-600 hover:text-green-700 underline underline-offset-4"
          >
            Didn't get the code? Resend OTP
          </button>
        </div>
      </div>
    </div>
  );
}