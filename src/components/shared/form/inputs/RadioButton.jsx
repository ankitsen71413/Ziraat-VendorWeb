// RadioGroup.jsx
import { Controller, useFormContext } from "react-hook-form";

/**
 * Props:
 *  - control?: react-hook-form control (optional if using FormProvider)
 *  - name: field name
 *  - label: string
 *  - options: string[]
 *  - error?: any
 */
export default function RadioGroup({
  control: controlProp,
  name,
  label,
  options,
  error,
}) {
  // Attempt to read form context (if using FormProvider)
  let formContext;
  try {
    formContext = useFormContext();
  } catch (e) {
    formContext = null;
  }

  // Prefer passed control, otherwise take from context
  const controllerControl = controlProp || formContext?.control;

  // Clear errors must come from form context — NOT from control
  const clearErrors = formContext?.clearErrors;

  return (
    <Controller
      control={controllerControl}
      name={name}
      render={({ field: { value, onChange }, fieldState }) => {
        const liveError = fieldState?.error || error;

        const handleSelect = (selected) => {
          onChange(selected);

          // Clear error immediately after selecting a radio option
          if (selected && typeof clearErrors === "function") {
            clearErrors(name);
          }
        };

        return (
          <div style={{ marginBottom: 20 }}>
            <p
              style={{
                fontSize: 16,
                fontWeight: "bold",
                marginBottom: 6,
              }}
            >
              {label}
            </p>

            {options.map((opt) => (
              <label
                key={opt}
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: 4,
                  cursor: "pointer",
                }}
              >
                <input
                  type="radio"
                  name={name}
                  value={opt}
                  checked={value === opt}
                  onChange={() => handleSelect(opt)}
                  style={{ marginRight: 8 }}
                />
                <span>{opt}</span>
              </label>
            ))}

            {liveError && (
              <p style={{ color: "red", marginTop: 4 }}>
                {liveError.message}
              </p>
            )}
          </div>
        );
      }}
    />
  );
}
