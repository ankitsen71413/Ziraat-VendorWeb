import { Controller } from "react-hook-form";

export default function FormDatePicker({
  control,
  name,
  label,
  optional = false,
  error,
}) {
  return (
    <Controller
      control={control}
      name={name}
      defaultValue=""
      render={({
        field: { onChange, value },
        fieldState: { error: fieldError },
      }) => {
        const showError = !!(fieldError || error);

        return (
          <div className="flex flex-col gap-1.5 w-full">
            {/* Label */}
            <label className="text-sm font-medium text-gray-800">
              {label}
              {!optional && <span className="ml-1 text-red-500">*</span>}
            </label>

            {/* Date Input */}
            <div className="relative w-full">
              <input
                type="date"
                value={value || ""}
                onChange={(e) => onChange(e.target.value || "")}
                className={`
                  w-full
                  min-h-[52px]
                  px-4
                  py-3
                  rounded-lg
                  border
                  bg-white
                  text-sm
                  outline-none
                  transition
                  appearance-none
                  ${value ? "text-gray-800" : "text-transparent"}
                  ${
                    showError
                      ? "border-red-500"
                      : "border-gray-300 hover:border-gray-400 focus:border-black"
                  }
                `}
              />

              {/* Custom Placeholder (used everywhere) */}
              {!value && (
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                  dd / mm / yyyy
                </span>
              )}
            </div>

            {/* Error */}
            {showError && (
              <p className="text-xs text-red-500 mt-1">
                {(fieldError || error)?.message || "Required Field"}
              </p>
            )}
          </div>
        );
      }}
    />
  );
}
