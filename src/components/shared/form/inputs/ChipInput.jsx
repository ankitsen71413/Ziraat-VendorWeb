import { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Plus, X } from "lucide-react";

export default function ChipInput({
  name,
  label,
  placeholder = "Add",
  error,
  required = false,
}) {
  const { control } = useFormContext();
  const [input, setInput] = useState("");

  return (
    <Controller
      control={control}
      name={name}
      defaultValue={[]}
      render={({ field: { value = [], onChange }, fieldState }) => {
        const liveError = fieldState?.error || error;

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
          <div className="flex flex-col gap-1.5">
            {/* Label */}
            <label className="text-sm font-medium text-gray-800">
              {label}
              {required && <span className="ml-1 text-red-500">*</span>}
            </label>

            {/* Chips + Input Wrapper */}
            <div className="flex flex-col gap-2">
              {/* Chips (only if exists) */}
              {value.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {value.map((item, index) => (
                    <div
                      key={item + index}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-300 bg-white"
                    >
                      <span className="text-sm text-gray-800">{item}</span>
                      <button
                        type="button"
                        onClick={() => handleRemove(index)}
                        className="hover:bg-gray-100 rounded-full p-1"
                      >
                        <X size={14} className="text-red-500" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Input */}
              <div
                className={`
        flex items-center justify-between
        rounded-lg border px-4 min-h-[52px] text-sm
        transition bg-white
        ${
          liveError
            ? "border-red-500"
            : "border-gray-300 hover:border-gray-400 focus-within:border-primary"
        }
      `}
              >
                <input
                  type="text"
                  placeholder={placeholder}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 outline-none bg-transparent text-sm"
                />

                <button
                  type="button"
                  onClick={handleAdd}
                  className="ml-2 p-2 hover:bg-gray-100 rounded-md"
                >
                  <Plus className="h-5 w-5 text-[var(--color-primary)]" />
                </button>
              </div>
            </div>

            {/* Error */}
            {liveError && (
              <p className="text-xs text-red-500">{liveError?.message}</p>
            )}
          </div>
        );
      }}
    />
  );
}
