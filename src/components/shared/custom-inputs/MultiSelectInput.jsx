import { useEffect, useState } from "react";
import { Controller, useWatch } from "react-hook-form";
import { Asterisk, Check, X } from "lucide-react";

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
      prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val],
    );
  };

  const removeOption = (val) => {
    setSelectedOptions((prev) => prev.filter((x) => x !== val));
  };

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange } }) => (
        <div style={{ marginBottom: 20 }}>
          {/* Label */}
          <div
            style={{ display: "flex", alignItems: "center", marginBottom: 6 }}
          >
            <span
              style={{
                fontWeight: 600,
                fontSize: 15,
                color: "var(--color-text)",
              }}
            >
              {label}
            </span>
            {!optional && (
              <Asterisk
                size={14}
                color="var(--color-error)"
                style={{ marginLeft: 4 }}
              />
            )}
          </div>

          {/* Trigger */}
          <div
            onClick={() => setOpen(true)}
            style={{
              minHeight: 52,
              padding: "8px 12px",
              borderRadius: 8,
              border: `1px solid ${
                error ? "var(--color-error)" : "var(--color-black)"
              }`,
              background: "var(--color-white)",
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 6,
              cursor: "pointer",
            }}
          >
            {selectedOptions.length ? (
              selectedOptions.map((v) => (
                <span
                  key={v}
                  style={{
                    background: "var(--color-primary)",
                    color: "var(--color-white)",
                    padding: "4px 8px",
                    borderRadius: 14,
                    fontSize: 12,
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  {options.find((o) => o.value === v)?.label || v}
                  <X
                    size={12}
                    style={{ cursor: "pointer" }}
                    onClick={() => removeOption(v)}
                  />
                </span>
              ))
            ) : (
              <span
                style={{ color: "var(--color-text-secondary)", fontSize: 14 }}
              >
                Select {label}
              </span>
            )}
          </div>

          {/* Error */}
          {error && (
            <p
              style={{
                color: "var(--color-error)",
                fontSize: 12,
                marginTop: 4,
              }}
            >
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
                background: "rgba(0, 0, 0, 0.5)",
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
                  background: "var(--color-white)",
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
                    borderBottom: "1px solid var(--color-border)",
                    fontWeight: 600,
                    color: "var(--color-text)",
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
                            selected
                              ? "var(--color-primary)"
                              : "var(--color-border)"
                          }`,
                          background: selected
                            ? "var(--color-primary-light)"
                            : "var(--color-white)",
                          cursor: "pointer",
                        }}
                      >
                        <span style={{ color: "var(--color-text)" }}>
                          {item.label}
                        </span>
                        {selected && (
                          <Check size={18} color="var(--color-primary)" />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Footer */}
                <div
                  style={{
                    padding: 16,
                    borderTop: "1px solid var(--color-border)",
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
                      background: "var(--color-primary)",
                      color: "var(--color-white)",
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
