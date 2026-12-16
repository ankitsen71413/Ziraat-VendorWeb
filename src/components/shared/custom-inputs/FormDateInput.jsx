import { Controller } from "react-hook-form";

export default function FormDatePicker({
  control,
  name,
  label,
  optional = false,
  error,
  min,
  max,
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

            <input
              type="date"
              value={value || ""}
              onChange={(e) => onChange(e.target.value || "")}
              onKeyDown={(e) => e.preventDefault()}
              onPaste={(e) => e.preventDefault()}
              min={min}
              max={max}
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
    cursor-pointer
    ${value ? "text-gray-800" : "text-gray-400"}
    ${
      showError
        ? "border-red-500"
        : "border-gray-300 hover:border-gray-400 focus:border-black"
    }
  `}
            />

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
