import { useEffect, useState } from "react";
import { Controller, useWatch } from "react-hook-form";
import { Asterisk, Check } from "lucide-react";

/**
 * Props:
 *  - control
 *  - name
 *  - label
 *  - options: { label: string, value: string | number }[]
 *  - error?: any
 *  - optional?: boolean
 */
export default function MultiSelectInput({
  control,
  name,
  label,
  options = [],
  error,
  optional = false,
}) {
  const [open, setOpen] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState([]);

  const value = useWatch({ control, name });

  useEffect(() => {
    if (Array.isArray(value)) {
      setSelectedOptions(value);
    }
  }, [value]);

  const toggleOption = (val) => {
    setSelectedOptions((prev) =>
      prev.includes(val)
        ? prev.filter((x) => x !== val)
        : [...prev, val]
    );
  };

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange } }) => (
        <div style={{ marginBottom: 20 }}>
          {/* Label */}
          <div style={{ display: "flex", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontWeight: 600, fontSize: 15 }}>{label}</span>
            {!optional && (
              <Asterisk size={14} color="#d32f2f" style={{ marginLeft: 4 }} />
            )}
          </div>

          {/* Trigger */}
          <div
            onClick={() => setOpen(true)}
            style={{
              minHeight: 44,
              padding: "8px 12px",
              borderRadius: 8,
              border: `1px solid ${error ? "#d32f2f" : "#ccc"}`,
              background: "#fff",
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 6,
              cursor: "pointer",
            }}
          >
            {value?.length ? (
              value.map((v) => (
                <span
                  key={v}
                  style={{
                    background: "#1976d2",
                    color: "#fff",
                    padding: "4px 8px",
                    borderRadius: 14,
                    fontSize: 12,
                  }}
                >
                  {options.find((o) => o.value === v)?.label || v}
                </span>
              ))
            ) : (
              <span style={{ color: "#999", fontSize: 14 }}>
                Select {label}
              </span>
            )}
          </div>

          {/* Error */}
          {error && (
            <p style={{ color: "#d32f2f", fontSize: 12, marginTop: 4 }}>
              {error.message || error}
            </p>
          )}

          {/* Modal */}
          {open && (
            <div
              onClick={() => setOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.5)",
                zIndex: 999,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: 16,
              }}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                style={{
                  width: "100%",
                  maxWidth: 420,
                  background: "#fff",
                  borderRadius: 12,
                  display: "flex",
                  flexDirection: "column",
                  maxHeight: "80vh",
                }}
              >
                {/* Header */}
                <div
                  style={{
                    padding: 16,
                    borderBottom: "1px solid #eee",
                    fontWeight: 600,
                  }}
                >
                  Select {label}
                </div>

                {/* Options */}
                <div
                  style={{
                    padding: 16,
                    overflowY: "auto",
                    flex: 1,
                  }}
                >
                  {options.map((item) => {
                    const selected = selectedOptions.includes(item.value);

                    return (
                      <div
                        key={item.value}
                        onClick={() => toggleOption(item.value)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "10px 12px",
                          borderRadius: 8,
                          marginBottom: 8,
                          border: `1px solid ${
                            selected ? "#1976d2" : "#ddd"
                          }`,
                          background: selected ? "#1976d215" : "#fff",
                          cursor: "pointer",
                        }}
                      >
                        <span>{item.label}</span>
                        {selected && <Check size={18} color="#1976d2" />}
                      </div>
                    );
                  })}
                </div>

                {/* Footer */}
                <div
                  style={{
                    padding: 16,
                    borderTop: "1px solid #eee",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onChange(selectedOptions);
                      setOpen(false);
                    }}
                    style={{
                      width: "100%",
                      height: 44,
                      background: "#1976d2",
                      color: "#fff",
                      border: "none",
                      borderRadius: 8,
                      fontSize: 15,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Add Selected
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    />
  );
}
