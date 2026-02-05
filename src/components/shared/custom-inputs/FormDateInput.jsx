// FormDatePicker.jsx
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
            <label className={`text-sm font-medium ${"text-gray-800"}`}>
              {label}
              {!optional && <span className="ml-1 text-red-500">*</span>}
            </label>

            {/* Input */}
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
                text-gray-400
                text-sm
                outline-none
                transition
                ${
                  showError
                    ? "border-red-500"
                    : "border-gray-300 hover:border-gray-400 focus:border-black"
                }
              `}
            />

            {/* Error */}
            {showError && (
              <p className="text-xs text-[var(--color-error)] mt-1">
                {(fieldError || error)?.message || "Required Field"}
              </p>
            )}
          </div>
        );
      }}
    />
  );
}
