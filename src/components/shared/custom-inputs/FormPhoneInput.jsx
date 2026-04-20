import { Controller, useFormContext } from "react-hook-form";
import { useState, useRef } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function FormNumberInput({
  name,
  label,
  type = "text", // phone | age | number | text | password | email | otp
  errors,
  required = false,
  countryCode = "+91",
  placeholder = label,
}) {
  const { control } = useFormContext();
  const [showPassword, setShowPassword] = useState(false);
  const otpRefs = useRef([]);

  return (
    <Controller
      name={name}
      control={control}
      defaultValue={type === "otp" ? "" : ""}
      render={({ field }) => {
        const value = field.value || "";
        const hasError = !!errors;

        /* ================= OTP HANDLING ================= */
        const handleOtpChange = (e, index) => {
          const val = e.target.value.replace(/\D/g, "").slice(0, 1);

          const otpArray = value.split("");
          otpArray[index] = val;

          const otpValue = otpArray.join("").slice(0, 6);
          field.onChange(otpValue);

          if (val && index < 5) {
            otpRefs.current[index + 1]?.focus();
          }
        };

        const handleOtpKeyDown = (e, index) => {
          if (e.key === "Backspace" && !value[index] && index > 0) {
            otpRefs.current[index - 1]?.focus();
          }
        };

        /* ================= NORMAL INPUT ================= */
        const handleChange = (e) => {
          let input = e.target.value;

          if (type === "shopName") {
            // allow alphabets, numbers, spaces and symbols
            input = input.replace(/[^a-zA-Z0-9\s&.,'()/-]/g, "");

            // remove multiple spaces
            input = input.replace(/\s+/g, " ");

            // max length 50
            input = input.slice(0, 50);
          }
          if (type === "price") {
            // allow only digits and dot
            input = input.replace(/[^0-9.]/g, "");

            // allow only ONE dot
            const firstDotIndex = input.indexOf(".");
            if (firstDotIndex !== -1) {
              const beforeDot = input.slice(0, firstDotIndex + 1);
              const afterDot = input
                .slice(firstDotIndex + 1)
                .replace(/\./g, ""); // remove extra dots
              input = beforeDot + afterDot;
            }

            // limit to 2 decimal places
            const parts = input.split(".");
            if (parts[1]?.length > 2) {
              input = parts[0] + "." + parts[1].slice(0, 2);
            }

            // prevent leading zeros like 00012
            if (parts[0]) {
              parts[0] = parts[0].replace(/^0+(?=\d)/, "");
              input = parts.join(".");
            }

            // optional max length (adjust if needed)
            input = input.slice(0, 6);
          }

          if (type === "phone") input = input.replace(/\D/g, "").slice(0, 10);
          if (type === "age") input = input.replace(/\D/g, "").slice(0, 3);
          if (type === "pincode") input = input.replace(/\D/g, "").slice(0, 6);
          if (type === "percentage") {
            // allow numbers and one decimal
            input = input.replace(/[^0-9.]/g, "");

            const parts = input.split(".");
            if (parts.length > 2) {
              input = parts[0] + "." + parts[1];
            }

            // max 100
            if (Number(input) > 100) {
              input = "100";
            }

            // limit to 2 decimal places
            if (parts[1]?.length > 2) {
              input = parts[0] + "." + parts[1].slice(0, 2);
            }
          }

          if (type === "batchNo") {
            // uppercase
            input = input.toUpperCase();

            // allow letters, numbers, dash, slash
            input = input.replace(/[^A-Z0-9/-]/g, "");

            // prevent multiple consecutive - or /
            input = input.replace(/[-/]{2,}/g, (match) => match[0]);

            // max length 20
            input = input.slice(0, 20);
          }
          if (type === "bankaccount") {
            // digits only
            input = input.replace(/\D/g, "");

            // max length 18 digits (safe global standard)
            input = input.slice(0, 18);
          }

          /* ===== GST NUMBER ===== */
          if (type === "gst") {
            // uppercase
            input = input.toUpperCase();

            // allow alphanumeric only
            input = input.replace(/[^A-Z0-9]/g, "");

            // max length 15
            input = input.slice(0, 15);
          }

          if (type === "number") {
            input = input.replace(/[^0-9.]/g, "");
            const parts = input.split(".");
            if (parts.length > 2) input = parts[0] + "." + parts[1];
          }

          if (type === "text") {
            input = input.slice(0, 16);
            input = input.replace(/[^a-zA-Z0-9\s,./-]/g, "");
          }
          if (type === "email") {
            input = input
              .replace(/[^a-zA-Z0-9@._-]/g, "") // allow valid chars only
              .replace(/@(?=.*@)/g, "") // remove duplicate @, keep only last one
              .slice(0, 32);
          }

          if (type === "address") {
            input = input.replace(/[^a-zA-Z0-9\s,./-]/g, "");
            input = input.slice(0, 24);
          }

          if (type === "branchname") {
            // allow letters, numbers, space, comma, dot, dash, slash
            input = input.replace(/[^a-zA-Z0-9\s,./-]/g, "");

            // remove multiple spaces
            input = input.replace(/\s+/g, " ");

            // max length 40
            input = input.slice(0, 32);
          }
          /* ================= LICENCE NUMBER ================= */
          if (type === "licence") {
            // convert to uppercase
            input = input.toUpperCase();

            // allow letters, numbers, slash, dash
            input = input.replace(/[^A-Z0-9/-]/g, "");

            // prevent multiple dashes or slashes together
            input = input.replace(/[-/]{2,}/g, (match) => match[0]);

            // max length 30
            input = input.slice(0, 24);
          }

          /* ================= PAN NUMBER ================= */
          if (type === "pan") {
            // convert to uppercase
            input = input.toUpperCase();

            // allow letters and numbers only
            input = input.replace(/[^A-Z0-9]/g, "");

            // max length 10
            input = input.slice(0, 10);
          }

          if (type === "ifsc") {
            // uppercase only
            input = input.toUpperCase();

            // allow letters and numbers only
            input = input.replace(/[^A-Z0-9]/g, "");

            // max length 11
            input = input.slice(0, 11);
          }

          if (type === "password") {
            // limit length 24
            input = input.slice(0, 24);
          }

          if (type === "name") {
            // allow alphabets and spaces only
            input = input.replace(/[^a-zA-Z\s]/g, "");

            // prevent multiple spaces
            input = input.replace(/\s+/g, " ");

            // max length 30
            input = input.slice(0, 18);
          }
          field.onChange(input);
        };

        const inputType =
          type === "password"
            ? showPassword
              ? "text"
              : "password"
            : type === "email"
              ? "email"
              : "text";

        return (
          <div className="flex flex-col gap-1.5 w-full">
            {/* Label */}
            <label className="text-sm font-medium text-black">
              {label}
              {required && <span className="ml-1 text-red-500">*</span>}
            </label>

            {/* ================= OTP UI ================= */}
            {type === "otp" ? (
              <div className="flex justify-between">
                {[...Array(6)].map((_, index) => (
                  <input
                    key={index}
                    ref={(el) => (otpRefs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={value[index] || ""}
                    onChange={(e) => handleOtpChange(e, index)}
                    onKeyDown={(e) => handleOtpKeyDown(e, index)}
                    className="w-12 h-12 text-center text-lg rounded-lg outline-none"
                    style={{
                      border: `1px solid ${
                        hasError ? "var(--color-error)" : "rgba(0,0,0,0.4)"
                      }`,
                    }}
                  />
                ))}
              </div>
            ) : (
              /* ================= NORMAL INPUT UI ================= */
              // <div
              //   className="flex items-center w-full rounded-[10px] overflow-hidden"
              //   style={{
              //     minHeight: 52,
              //     backgroundColor: "var(--color-white)",
              //     border: `1px solid ${
              //       hasError ? "var(--color-error)" : "rgba(0,0,0,0.4)"
              //     }`,
              //   }}
              // >
              //   {type === "phone" && (
              //     <span className="pl-2 text-gray-500 font-medium">
              //       {countryCode}
              //     </span>
              //   )}

              //   <input
              //     type={inputType}
              //     value={value}
              //     placeholder={placeholder}
              //     onChange={handleChange}
              //     className="flex-1 px-2 outline-none bg-transparent text-[16px] placeholder:text-[16px] placeholder:text-gray-400"
              //   />

              //   {type === "password" && (
              //     <button
              //       type="button"
              //       onClick={() => setShowPassword(!showPassword)}
              //       className="pr-4 text-gray-500"
              //     >
              //       {!showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              //     </button>
              //   )}
              // </div>
              <div
                className="relative w-full rounded-[10px]"
                style={{
                  minHeight: 52,
                  backgroundColor: "var(--color-white)",
                  border: `1px solid ${
                    hasError ? "var(--color-error)" : "rgba(0,0,0,0.4)"
                  }`,
                }}
              >
                {/* Country Code */}
                {type === "phone" && (
                  <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
                    {countryCode}
                  </span>
                )}

                {/* Input */}
                <input
                  type={inputType}
                  value={value}
                  placeholder={placeholder}
                  onChange={handleChange}
                  className={`w-full outline-none bg-transparent text-[16px] placeholder:text-[16px] placeholder:text-gray-400
      ${type === "phone" ? "pl-12" : "pl-3"}
      ${type === "password" ? "pr-12" : "pr-3"}
    `}
                  style={{ height: 52 }}
                />

                {/* Eye Icon */}
                {type === "password" && (
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  >
                    {!showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                )}
              </div>
            )}

            {/* Error */}
            {hasError && (
              <span className="text-xs text-red-500">
                {errors.message || errors}
              </span>
            )}
          </div>
        );
      }}
    />
  );
}
