// FormDatePicker.jsx
import { useState } from "react";
import { Controller } from "react-hook-form";
import { colors } from "@/src/constants/colors"; // Import root colors

export default function FormDatePicker({
  control,
  name,
  label,
  optional = false,
  error,
}) {
  const [show, setShow] = useState(false); // kept for reference parity

  // Normalize backend dates: "2025-12-10T00:00:00" → "2025-12-10"
  const normalizeDate = (date) => {
    if (!date) return "";
    return date.includes("T") ? date.split("T")[0] : date;
  };

  // Format selected date into "YYYY-MM-DD"
  const formatDate = (date) => {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange, value },
        fieldState: { error: fieldError },
      }) => {
        const showError = !!(fieldError || error);
        const normalizedValue = normalizeDate(value);

        return (
          <div style={{ marginBottom: 16 }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                width: "100%",
              }}
            >
              <label
                style={{
                  marginBottom: 8,
                  fontSize: 14,
                  fontWeight: 500,
                  color: showError ? colors.error : colors.dark,
                }}
              >
                {label}
                {!optional && (
                  <span style={{ color: colors.error }}> *</span>
                )}
              </label>

              <input
                type="date"
                value={normalizedValue}
                onChange={(e) => {
                  const v = e.target.value;
                  if (!v) return onChange("");
                  onChange(v); // Always "YYYY-MM-DD"
                }}
                style={{
                  padding: "10px",
                  borderRadius: 8,
                  border: `1px solid ${
                    showError ? colors.error : colors.neutral
                  }`,
                  fontSize: 16,
                  outline: "none",
                  backgroundColor: colors.light,
                  color: colors.dark,
                }}
              />

              {showError && (
                <span
                  style={{
                    color: colors.error,
                    fontSize: 12,
                    marginTop: 4,
                  }}
                >
                  {(fieldError || error)?.message || "Required Field"}
                </span>
              )}
            </div>
          </div>
        );
      }}
    />
  );
}
