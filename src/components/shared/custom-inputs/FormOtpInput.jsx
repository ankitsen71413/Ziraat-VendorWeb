import { Controller, useFormContext } from "react-hook-form";
import { useRef } from "react";

export default function FormOtpInput({
  name,
  label,
  errors,
  required = false,
  length = 6,
}) {
  const { control } = useFormContext();
  const otpRefs = useRef([]);

  return (
    <Controller
      name={name}
      control={control}
      defaultValue=""
      render={({ field }) => {
        const value = field.value || "";
        const hasError = !!errors;

        const handleOtpChange = (e, index) => {
          const val = e.target.value.replace(/\D/g, "").slice(0, 1);

          const otpArray = value.split("");
          otpArray[index] = val;

          const otpValue = otpArray.join("").slice(0, length);
          field.onChange(otpValue);

          if (val && index < length - 1) {
            otpRefs.current[index + 1]?.focus();
          }
        };

        const handleOtpKeyDown = (e, index) => {
          if (e.key === "Backspace" && !value[index] && index > 0) {
            otpRefs.current[index - 1]?.focus();
          }
        };

        return (
          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-sm font-medium text-black">
              {label}
              {required && <span className="ml-1 text-red-500">*</span>}
            </label>

            <div className="flex justify-between w-full gap-2">
              {[...Array(length)].map((_, index) => (
                <input
                  key={index}
                  ref={(el) => (otpRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={value[index] || ""}
                  onChange={(e) => handleOtpChange(e, index)}
                  onKeyDown={(e) => handleOtpKeyDown(e, index)}
                  className="w-12 h-12 text-center text-lg rounded-lg outline-none"
                  style={{
                    border: `1px solid ${
                      hasError ? "var(--color-error)" : "rgba(0,0,0,0.4)"
                    }`,
                  }}
                />
              ))}
            </div>

            {/* Error */}
            {hasError && (
              <span className="text-xs text-red-500">
                {errors.message || errors}
              </span>
            )}
          </div>
        );
      }}
    />
  );
}
