import { Controller } from "react-hook-form";

export default function ToggleInput({
  control,
  name,
  label,
  optional = false,
  error,
  disabled = false,
  onValueChange,
}) {
  return (
    <Controller
      name={name}
      control={control}
      defaultValue={false}
      render={({ field: { value, onChange }, fieldState }) => {
        const liveError = fieldState?.error || error;

        return (
          <div className="flex flex-col gap-1.5">
            {/* Label */}
            {label && (
              <label className="text-sm font-medium text-[var(--color-black)]">
                {label}
                {!optional && (
                  <span className="ml-1 text-[var(--color-error)]">*</span>
                )}
              </label>
            )}

            {/* Toggle */}
            <button
              type="button"
              disabled={disabled}
              onClick={() => {
                if (disabled) return;
                const nextValue = !value;
                onChange(nextValue);
                onValueChange?.(nextValue);
              }}
              className={`
                relative inline-flex h-6 w-11 items-center rounded-full
                transition-colors duration-200 border border-transparent
                ${
                  disabled
                    ? "bg-[var(--color-gray)] cursor-not-allowed opacity-50"
                    : value
                    ? "bg-[var(--color-primary)]"
                    : "bg-[var(--color-gray)]"
                }
              `}
            >
              <span
                className={`
                  inline-block h-4 w-4 transform rounded-full bg-[var(--color-white)]
                  transition-transform duration-200 shadow-sm
                  ${value ? "translate-x-6" : "translate-x-1"}
                `}
              />
            </button>

            {/* Error */}
            {liveError && (
              <p className="text-xs text-[var(--color-error)] mt-1">
                Required field
              </p>
            )}
          </div>
        );
      }}
    />
  );
}