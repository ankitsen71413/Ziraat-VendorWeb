import { Controller, useFormContext } from "react-hook-form";

export default function FormTextArea({
  name,
  label,
  rows = 4,
  errors,
  required = false,
  placeholder = "",
}) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      defaultValue=""
      render={({ field }) => {
        const hasError = !!errors;

        return (
          <div className="flex flex-col gap-1.5 w-full">
            {/* Label — matches FormNumberInput exactly */}
            <label className="text-sm font-medium text-black">
              {label}
              {required && <span className="ml-1 text-red-500">*</span>}
            </label>

            {/* Textarea — same border/radius/bg style as FormNumberInput */}
            <div
              className="w-full rounded-[10px]"
              style={{
                backgroundColor: "var(--color-white)",
                border: `1px solid ${
                  hasError ? "var(--color-error)" : "rgba(0,0,0,0.4)"
                }`,
              }}
            >
              <textarea
                {...field}
                rows={rows}
                placeholder={placeholder}
                className="w-full outline-none bg-transparent text-[16px] placeholder:text-[16px] placeholder:text-gray-400 px-3 py-3 resize-none rounded-[10px]"
              />
            </div>

            {/* Error — matches FormNumberInput exactly */}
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
