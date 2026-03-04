import { INPUT_CONFIG } from "./InputConfig";
import { sanitizeNumberInput } from "./InputUtils";

export default function ProductFormInput({
  name,
  label,
  type = "text",
  value,
  onChange,
  error,
  required = false,
}) {
  const config = INPUT_CONFIG[type];

  const handleChange = (e) => {
    let input = e.target.value;

    if (!config) {
      onChange(name, input);
      return;
    }

    // NUMBER TYPES
    if (config.type === "number") {
      if (input.includes("-")) return;

      input = sanitizeNumberInput(input, config);

      if (input === "") {
        onChange(name, "");
        return;
      }

      const num = Number(input);
      if (Number.isNaN(num)) return;
      if (num > config.max) return;

      onChange(name, input);
      return;
    }

    if (config.type === "text") {
      if (config.maxLength && input.length > config.maxLength) return;
      if (config.pattern && !config.pattern.test(input)) return;

      onChange(name, input);
    }
  };

  const handleBlur = () => {
    if (!config || config.type !== "number" || value === "") return;

    let num = Number(value);

    if (num < config.min) num = config.min;
    if (num > config.max) num = config.max;

    onChange(name, num);
  };

  const showError =
    error || (required && (value === "" || value === undefined));

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label className="text-sm font-medium">
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      <div
        className={`flex items-center w-full rounded-[10px] border ${
          showError ? "border-red-500" : "border-gray-400"
        }`}
        style={{ minHeight: 52 }}
      >
        <input
          type="text"
          value={value ?? ""}
          placeholder={label}
          onChange={handleChange}
          onBlur={handleBlur}
          inputMode={
            config?.type === "number"
              ? config.decimals === 0
                ? "numeric"
                : "decimal"
              : "text"
          }
          className="flex-1 px-3 outline-none bg-transparent"
        />
      </div>

      {showError && (
        <span className="text-xs text-red-500">
          {error || "Required Field"}
        </span>
      )}
    </div>
  );
}
