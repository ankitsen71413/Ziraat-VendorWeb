import { useEffect, useState } from "react";
import { Controller, useWatch } from "react-hook-form";
import { Asterisk, Check, Plus, X } from "lucide-react";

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

  const addCustomOption = () => {
    const trimmed = search.trim();

    if (trimmed.length < 3 || trimmed.length > 30) return;
    if (!/^[a-zA-Z0-9]+$/.test(trimmed)) return;

    if (!selectedOptions.includes(trimmed)) {
      setSelectedOptions((prev) => [...prev, trimmed]);
    }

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
                  <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                    <input
                      type="text"
                      value={search}
                      placeholder={`${label} (3-30 characters)`}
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
                        height: 44,
                        padding: "0 12px",
                        borderRadius: 8,
                        border: "1px solid var(--color-black)",
                        outline: "none",
                        fontSize: 14,
                        background: "var(--color-white)",
                        color: "var(--color-text)",
                      }}
                    />

                    {/* Simple + Button */}
                    <button
                      type="button"
                      onClick={addCustomOption}
                      style={{
                        height: 44,
                        width: 44,
                        borderRadius: 8,
                        border: "1px solid var(--color-border)",
                        background: "var(--color-primary)",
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
                      <Plus size={18} />
                    </button>
                  </div>

                  {/* Options */}
                  {filteredOptions.map((item) => {
                    const selected = selectedOptions.includes(item.value);

                    return (
                      <div
                        key={item.value}
                        onClick={() => toggleOption(item.value)}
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

                {/* Footer */}
                {showAddBtn && (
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
                        height: 46,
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
                )}
              </div>
            </div>
          )}
        </div>
      )}
    />
  );
}
