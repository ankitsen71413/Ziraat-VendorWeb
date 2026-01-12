// ChipInput.jsx
import { useState } from "react";
import { Controller } from "react-hook-form";
import { Plus, X } from "lucide-react"; // web lucide
import { colors } from "@mui/material";

/**
 * Props:
 *  - control: react-hook-form control
 *  - name: field name
 *  - label: string
 *  - placeholder?: string
 *  - error?: any
 *  - required?: boolean
 */
export default function ChipInput({
  control,
  name,
  label,
  placeholder = "Add",
  error,
  required = false,
}) {
  const [input, setInput] = useState("");

  return (
    <Controller
      control={control}
      name={name}
      defaultValue={[]}
      render={({ field: { value, onChange } }) => {
        const handleAdd = () => {
          const trimmed = input.trim();
          if (!trimmed) return;
          onChange([...value, trimmed]);
          setInput("");
        };

        const handleRemove = (index) => {
          const filtered = value.filter((_, i) => i !== index);
          onChange(filtered);
        };

        return (
          <div style={{ marginBottom: 10 }}>
            <p
              style={{
                fontSize: 16,
                fontWeight: 600,
                marginBottom: 8,
                color: colors.dark,
              }}
            >
              {label}
              {required && (
                <span style={{ color: colors.error }}> *</span>
              )}
            </p>

            {/* Chips */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                marginBottom: 8,
              }}
            >
              {value?.map((item, index) => (
                <div
                  key={item + index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    backgroundColor: "#fff",
                    border: `1px solid ${colors.neutral}`,
                    padding: "4px 12px",
                    borderRadius: 999,
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontSize: 14,
                      color: colors.dark,
                    }}
                  >
                    {item}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleRemove(index)}
                    style={{
                      marginLeft: 8,
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <X size={14} color={colors.error} />
                  </button>
                </div>
              ))}
            </div>

            {/* Input */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                border: `1px solid ${colors.neutral}`,
                borderRadius: 6,
                backgroundColor: "#fff",
                padding: "12px",
              }}
            >
              <input
                type="text"
                placeholder={placeholder}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                style={{
                  flex: 1,
                  border: "none",
                  outline: "none",
                  fontSize: 16,
                  color: colors.dark,
                }}
              />

              <button
                type="button"
                onClick={handleAdd}
                style={{
                  marginLeft: 8,
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Plus size={24} color={colors.primary} />
              </button>
            </div>

            {error && (
              <p
                style={{
                  color: colors.error,
                  marginTop: 4,
                  marginBottom: 0,
                  fontSize: 12,
                }}
              >
                {error?.message}
              </p>
            )}
          </div>
        );
      }}
    />
  );
}
