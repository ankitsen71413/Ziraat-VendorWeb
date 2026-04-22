import { useEffect, useRef, useState } from "react";
import { Controller, useWatch } from "react-hook-form";
import { Asterisk, Check, Plus, X } from "lucide-react";
import { toast } from "react-toastify";

export default function CreatableMultiSelectInput({
  control,
  name,
  label,
  options = [],
  error,
  optional = false,
  showAddBtn = false,
}) {
  const [open, setOpen] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [search, setSearch] = useState("");
  const inputRef = useRef(null);

  const value = useWatch({ control, name });
  useEffect(() => {
    if (open && inputRef.current) {
      // small timeout ensures DOM fully painted
      setTimeout(() => {
        inputRef.current.focus();
      }, 0);
    }
  }, [open]);

  useEffect(() => {
    if (Array.isArray(value)) {
      setSelectedOptions(value);
    }
  }, [value]);
  const toggleOption = (val, onChange) => {
    setSelectedOptions((prev) => {
      const updated = prev.includes(val)
        ? prev.filter((x) => x !== val)
        : [...prev, val];

      onChange(updated);
      return updated;
    });
  };

  const removeOption = (val, onChange) => {
    setSelectedOptions((prev) => {
      const updated = prev.filter((x) => x !== val);
      onChange(updated);
      return updated;
    });
  };

  const addCustomOption = (onChange) => {
    const trimmed = search.trim();

    // Length check
    if (trimmed.length < 3) {
      toast.error(`${label} must be at least 3 characters`);
      return;
    }

    if (trimmed.length > 30) {
      toast.error(`${label} cannot exceed 30 characters`);
      return;
    }

    // Character validation
    if (!/^[a-zA-Z0-9\s]+$/.test(trimmed)) {
      toast.error(`Only letters and numbers are allowed`);
      return;
    }

    // Duplicate check
    if (selectedOptions.includes(trimmed)) {
      toast.warning(`"${trimmed}" already added`);
      return;
    }

    // Add option
    const updated = [...selectedOptions, trimmed];
    setSelectedOptions(updated);
    onChange(updated);

    toast.success(`"${trimmed}" added`);

    setSearch("");
  };

  const filteredOptions = options.filter((o) =>
    o.label.toLowerCase().includes(search.toLowerCase()),
  );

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
                error ? "var(--color-error)" : "rgba(0,0,0,0.4)"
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
                    size={14}
                    style={{ cursor: "pointer" }}
                    onClick={() => removeOption(v, onChange)}
                  />
                </span>
              ))
            ) : (
              <span
                style={{ color: "var(--color-text-secondary)", fontSize: 14 }}
              >
                Select or add {label}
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

          {/* Popup */}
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
                  maxHeight: "85vh",
                }}
              >
                {/* Header */}
                <div
                  style={{
                    padding: 18,
                    borderBottom: "1px solid var(--color-border)",
                    fontWeight: 600,
                    color: "var(--color-text)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>Select or Add {label}</span>

                  {!showAddBtn && (
                    <X
                      size={20}
                      color="var(--color-error)"
                      style={{ cursor: "pointer" }}
                      onClick={() => setOpen(false)}
                    />
                  )}
                </div>

                {/* Body */}
                <div
                  style={{
                    paddingBottom: 16,
                    paddingRight: 16,
                    paddingLeft: 16,
                    overflowY: "auto",
                    flex: 1,
                  }}
                >
                  {/* Search + Add */}
                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      marginBottom: 12,
                      width: "100%",
                      maxWidth: "100%",
                      boxSizing: "border-box",
                      alignItems: "center",
                    }}
                  >
                    {/* INPUT */}
                    <input
                      ref={inputRef}
                      type="text"
                      value={search}
                      placeholder={`Add if not listed`}
                      onChange={(e) => {
                        const value = e.target.value;
                        const cleanValue = value.replace(/[^a-zA-Z0-9]/g, "");
                        if (cleanValue.length <= 30) {
                          setSearch(cleanValue);
                        }
                      }}
                      minLength={3}
                      maxLength={30}
                      style={{
                        flex: 1,
                        minWidth: 0,
                        height: 40,
                        padding: "0 10px",
                        borderRadius: 8,
                        border: "1px solid var(--color-black)",
                        outline: "none",
                        fontSize: 14,
                        background: "var(--color-white)",
                        color: "var(--color-text)",
                      }}
                    />

                    <button
                      type="button"
                      onClick={() => addCustomOption(onChange)}
                      style={{
                        flexShrink: 0,
                        height: 40,
                        width: 40,
                        borderRadius: 8,
                        border: "1px solid var(--color-border)",
                        background: "var(--color-secondary)",
                        color: "var(--color-white)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.opacity = "0.85";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.opacity = "1";
                      }}
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  {/* Options */}
                  {filteredOptions.map((item) => {
                    const selected = selectedOptions.includes(item.value);

                    return (
                      <div
                        key={item.value}
                        onClick={() => toggleOption(item.value, onChange)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "12px 14px",
                          borderRadius: 8,
                          marginBottom: 8,
                          border: `1px solid ${
                            selected
                              ? "var(--color-primary)"
                              : "var(--color-black)"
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
              </div>
            </div>
          )}
        </div>
      )}
    />
  );
}
