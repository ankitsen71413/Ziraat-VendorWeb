// import { Controller, useFormContext } from "react-hook-form";

// export default function FormPhoneInput({
//   name,
//   label,
//   errors,
//   required = false,
//   countryCode = "+91",
// }) {
//   const { control } = useFormContext();

//   return (
//     <Controller
//       name={name}
//       control={control}
//       defaultValue=""
//       render={({ field }) => {
//         const phoneValue = field.value || "";
//         const hasError = !!errors;

//         return (
//           <div className="flex flex-col gap-1.5 w-full">
//             {/* Label */}
//             <label
//               className="text-sm font-medium"
//               style={{
//                 color: "var(--color-black)",
//               }}
//             >
//               {label}
//               {required && (
//                 <span className="ml-1" style={{ color: "var(--color-error)" }}>
//                   *
//                 </span>
//               )}
//             </label>

//             <div
//               className="flex w-full rounded-[10px] overflow-hidden"
//               style={{
//                 minHeight: 52,

//                 backgroundColor: "var(--color-white)",
//                 border: `1px solid ${
//                   hasError ? "var(--color-error)" : "rgba(0,0,0,0.4)"
//                 }`,
//               }}
//             >
//               <span
//                 className="flex items-center pl-3 font-medium"
//                 style={{
//                   borderRight: ` ${hasError ? "var(--color-error)" : "rgba(0,0,0,0.4)"}`,
//                   color: "rgba(0,0,0,0.4",
//                 }}
//               >
//                 {countryCode}
//                 {/* <span
//                   style={{
//                     color: "rgba(0,0,0,0.2",
//                   }}
//                 >
//                   |
//                 </span> */}
//               </span>

//               <input
//                 type="tel"
//                 value={phoneValue}
//                 placeholder={label}
//                 onChange={(e) => {
//                   const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
//                   field.onChange(digits);
//                 }}
//                 className="flex-1 outline-none px-2"
//                 style={{
//                   color: "var(--color-black)",
//                   fontSize: "0.95rem",
//                   backgroundColor: "transparent",
//                 }}
//               />
//             </div>

//             {/* Error text */}
//             {hasError && (
//               <span
//                 className="text-xs mt-1"
//                 style={{ color: "var(--color-error)" }}
//               >
//                 {errors.message || errors}
//               </span>
//             )}
//           </div>
//         );
//       }}
//     />
//   );
// }
// import { Controller, useFormContext } from "react-hook-form";

// export default function FormNumberInput({
//   name,
//   label,
//   type = "phone",
//   errors,
//   required = false,
//   countryCode = "+91",
// }) {
//   const { control } = useFormContext();

//   return (
//     <Controller
//       name={name}
//       control={control}
//       defaultValue=""
//       render={({ field }) => {
//         const value = field.value || "";
//         const hasError = !!errors;

//         const handleChange = (e) => {
//           let input = e.target.value;

//           if (type === "phone") {
//             input = input.replace(/\D/g, "").slice(0, 10);
//           }

//           if (type === "age") {
//             input = input.replace(/\D/g, "").slice(0, 3);
//           }

//           if (type === "number") {
//             input = input.replace(/[^0-9.]/g, "");

//             const parts = input.split(".");
//             if (parts.length > 2) {
//               input = parts[0] + "." + parts[1];
//             }
//           }

//           field.onChange(input);
//         };

//         return (
//           <div className="flex flex-col gap-1.5 w-full">
//             <label
//               className="text-sm font-medium"
//               style={{ color: "var(--color-black)" }}
//             >
//               {label}
//               {required && (
//                 <span className="ml-1" style={{ color: "var(--color-error)" }}>
//                   *
//                 </span>
//               )}
//             </label>

//             <div
//               className="flex w-full rounded-[10px] overflow-hidden"
//               style={{
//                 minHeight: 52,
//                 backgroundColor: "var(--color-white)",
//                 border: `1px solid ${
//                   hasError ? "var(--color-error)" : "rgba(0,0,0,0.4)"
//                 }`,
//               }}
//             >
//               {type === "phone" && (
//                 <span
//                   className="flex items-center pl-2 font-medium"
//                   style={{
//                     color: "rgba(0,0,0,0.4)",
//                   }}
//                 >
//                   {countryCode}
//                 </span>
//               )}

//               <input
//                 type="text"
//                 value={value}
//                 placeholder={label}
//                 inputMode={type === "number" ? "decimal" : "numeric"}
//                 onChange={handleChange}
//                 className="flex-1 outline-none px-2"
//                 style={{
//                   color: "var(--color-black)",
//                   fontSize: "0.95rem",
//                   backgroundColor: "transparent",
//                 }}
//               />
//             </div>

//             {hasError && (
//               <span
//                 className="text-xs mt-1"
//                 style={{ color: "var(--color-error)" }}
//               >
//                 {errors.message || errors}
//               </span>
//             )}
//           </div>
//         );
//       }}
//     />
//   );
// }
// import { Controller, useFormContext } from "react-hook-form";

// export default function FormNumberInput({
//   name,
//   label,
//   type = "text", // phone | age | number | text
//   errors,
//   required = false,
//   countryCode = "+91",
// }) {
//   const { control } = useFormContext();

//   return (
//     <Controller
//       name={name}
//       control={control}
//       defaultValue=""
//       render={({ field }) => {
//         const value = field.value || "";
//         const hasError = !!errors;

//         const handleChange = (e) => {
//           let input = e.target.value;

//           if (type === "phone") {
//             input = input.replace(/\D/g, "").slice(0, 10);
//           }

//           if (type === "age") {
//             input = input.replace(/\D/g, "").slice(0, 3);
//           }

//           if (type === "number") {
//             input = input.replace(/[^0-9.]/g, "");
//             const parts = input.split(".");
//             if (parts.length > 2) {
//               input = parts[0] + "." + parts[1];
//             }
//           }

//           if (type === "text") {
//             input = input.slice(0, 16); // ✅ max 16 chars
//           }

//           field.onChange(input);
//         };

//         return (
//           <div className="flex flex-col gap-1.5 w-full">
//             {/* Label */}
//             <label
//               className="text-sm font-medium"
//               style={{ color: "var(--color-black)" }}
//             >
//               {label}
//               {required && (
//                 <span className="ml-1" style={{ color: "var(--color-error)" }}>
//                   *
//                 </span>
//               )}
//             </label>

//             <div
//               className="flex w-full rounded-[10px] overflow-hidden"
//               style={{
//                 minHeight: 52,
//                 backgroundColor: "var(--color-white)",
//                 border: `1px solid ${
//                   hasError ? "var(--color-error)" : "rgba(0,0,0,0.4)"
//                 }`,
//               }}
//             >
//               {/* +91 only for phone */}
//               {type === "phone" && (
//                 <span
//                   className="flex items-center pl-2 font-medium"
//                   style={{
//                     color: "rgba(0,0,0,0.4)",
//                   }}
//                 >
//                   {countryCode}
//                 </span>
//               )}

//               <input
//                 type="text"
//                 value={value}
//                 placeholder={label}
//                 inputMode={
//                   type === "number"
//                     ? "decimal"
//                     : type === "text"
//                       ? "text"
//                       : "numeric"
//                 }
//                 onChange={handleChange}
//                 className="flex-1 outline-none px-2"
//                 style={{
//                   color: "var(--color-black)",
//                   fontSize: "0.95rem",
//                   backgroundColor: "transparent",
//                 }}
//               />
//             </div>

//             {/* Error */}
//             {hasError && (
//               <span
//                 className="text-xs mt-1"
//                 style={{ color: "var(--color-error)" }}
//               >
//                 {errors.message || errors}
//               </span>
//             )}
//           </div>
//         );
//       }}
//     />
//   );
// }
// import { Controller, useFormContext } from "react-hook-form";
// import { useState } from "react";
// import { Eye, EyeOff } from "lucide-react";

// export default function FormNumberInput({
//   name,
//   label,
//   type = "text", // phone | age | number | text | password
//   errors,
//   required = false,
//   countryCode = "+91",
// }) {
//   const { control } = useFormContext();
//   const [showPassword, setShowPassword] = useState(false);

//   return (
//     <Controller
//       name={name}
//       control={control}
//       defaultValue=""
//       render={({ field }) => {
//         const value = field.value || "";
//         const hasError = !!errors;

//         const handleChange = (e) => {
//           let input = e.target.value;

//           if (type === "phone") {
//             input = input.replace(/\D/g, "").slice(0, 10);
//           }

//           if (type === "age") {
//             input = input.replace(/\D/g, "").slice(0, 3);
//           }

//           if (type === "number") {
//             input = input.replace(/[^0-9.]/g, "");
//             const parts = input.split(".");
//             if (parts.length > 2) {
//               input = parts[0] + "." + parts[1];
//             }
//           }

//           if (type === "text") {
//             input = input.slice(0, 16);
//           }

//           field.onChange(input);
//         };

//         const inputType =
//           type === "password" ? (showPassword ? "text" : "password") : "text";

//         return (
//           <div className="flex flex-col gap-1.5 w-full">
//             {/* Label */}
//             <label
//               className="text-sm font-medium"
//               style={{ color: "var(--color-black)" }}
//             >
//               {label}
//               {required && (
//                 <span className="ml-1" style={{ color: "var(--color-error)" }}>
//                   *
//                 </span>
//               )}
//             </label>

//             <div
//               className="flex items-center w-full rounded-[10px] overflow-hidden"
//               style={{
//                 minHeight: 52,
//                 backgroundColor: "var(--color-white)",
//                 border: `1px solid ${
//                   hasError ? "var(--color-error)" : "rgba(0,0,0,0.4)"
//                 }`,
//               }}
//             >
//               {/* +91 for phone */}
//               {type === "phone" && (
//                 <span
//                   className="flex items-center pl-2 font-medium"
//                   style={{ color: "rgba(0,0,0,0.4)" }}
//                 >
//                   {countryCode}
//                 </span>
//               )}

//               <input
//                 type={inputType}
//                 value={value}
//                 placeholder={label}
//                 inputMode={
//                   type === "number"
//                     ? "decimal"
//                     : type === "text" || type === "password"
//                       ? "text"
//                       : "numeric"
//                 }
//                 onChange={handleChange}
//                 className="flex-1 outline-none px-2"
//                 style={{
//                   color: "var(--color-black)",
//                   fontSize: "0.95rem",
//                   backgroundColor: "transparent",
//                 }}
//               />

//               {/* 👁 Password Toggle */}
//               {type === "password" && (
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="px-3"
//                   style={{ color: "rgba(0,0,0,0.5)" }}
//                 >
//                   {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                 </button>
//               )}
//             </div>

//             {/* Error */}
//             {hasError && (
//               <span
//                 className="text-xs mt-1"
//                 style={{ color: "var(--color-error)" }}
//               >
//                 {errors.message || errors}
//               </span>
//             )}
//           </div>
//         );
//       }}
//     />
//   );
// }
// import { Controller, useFormContext } from "react-hook-form";
// import { useState } from "react";
// import { Eye, EyeOff } from "lucide-react";

// export default function FormNumberInput({
//   name,
//   label,
//   type = "text", // phone | age | number | text | password | email
//   errors,
//   required = false,
//   countryCode = "+91",
// }) {
//   const { control } = useFormContext();
//   const [showPassword, setShowPassword] = useState(false);

//   return (
//     <Controller
//       name={name}
//       control={control}
//       defaultValue=""
//       render={({ field }) => {
//         const value = field.value || "";
//         const hasError = !!errors;

//         const handleChange = (e) => {
//           let input = e.target.value;

//           if (type === "phone") {
//             input = input.replace(/\D/g, "").slice(0, 10);
//           }

//           if (type === "age") {
//             input = input.replace(/\D/g, "").slice(0, 3);
//           }
//           if (type === "pincode") {
//             input = input.replace(/\D/g, "").slice(0, 6);
//           }

//           if (type === "number") {
//             input = input.replace(/[^0-9.]/g, "");
//             const parts = input.split(".");
//             if (parts.length > 2) {
//               input = parts[0] + "." + parts[1];
//             }
//           }

//           if (type === "text") {
//             input = input.slice(0, 16);
//           }

//           if (type === "email") {
//             // allow valid email characters only
//             input = input.replace(/[^a-zA-Z0-9@._-]/g, "");
//           }

//           field.onChange(input);
//         };

//         const inputType =
//           type === "password"
//             ? showPassword
//               ? "text"
//               : "password"
//             : type === "email"
//               ? "email"
//               : "text";

//         return (
//           <div className="flex flex-col gap-1.5 w-full">
//             {/* Label */}
//             <label
//               className="text-sm font-medium"
//               style={{ color: "var(--color-black)" }}
//             >
//               {label}
//               {required && (
//                 <span className="ml-1" style={{ color: "var(--color-error)" }}>
//                   *
//                 </span>
//               )}
//             </label>

//             <div
//               className="flex items-center w-full rounded-[10px] overflow-hidden"
//               style={{
//                 minHeight: 52,
//                 backgroundColor: "var(--color-white)",
//                 border: `1px solid ${
//                   hasError ? "var(--color-error)" : "rgba(0,0,0,0.4)"
//                 }`,
//               }}
//             >
//               {/* +91 only for phone */}
//               {type === "phone" && (
//                 <span
//                   className="flex items-center pl-2 font-medium"
//                   style={{ color: "rgba(0,0,0,0.4)" }}
//                 >
//                   {countryCode}
//                 </span>
//               )}

//               <input
//                 type={inputType}
//                 value={value}
//                 placeholder={label}
//                 inputMode={
//                   type === "number"
//                     ? "decimal"
//                     : type === "email"
//                       ? "email"
//                       : type === "text" || type === "password"
//                         ? "text"
//                         : "numeric"
//                 }
//                 autoComplete={type === "email" ? "email" : "off"}
//                 onChange={handleChange}
//                 className="flex-1 outline-none px-2"
//                 style={{
//                   color: "var(--color-black)",
//                   fontSize: "0.95rem",
//                   backgroundColor: "transparent",
//                 }}
//               />

//               {/* 👁 Password Toggle */}
//               {type === "password" && (
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="px-3"
//                   style={{ color: "rgba(0,0,0,0.5)" }}
//                 >
//                   {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                 </button>
//               )}
//             </div>

//             {/* Error */}
//             {hasError && (
//               <span
//                 className="text-xs mt-1"
//                 style={{ color: "var(--color-error)" }}
//               >
//                 {errors.message || errors}
//               </span>
//             )}
//           </div>
//         );
//       }}
//     />
//   );
// }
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

          if (type === "phone") input = input.replace(/\D/g, "").slice(0, 10);
          if (type === "age") input = input.replace(/\D/g, "").slice(0, 3);
          if (type === "pincode") input = input.replace(/\D/g, "").slice(0, 6);
          if (type === "bankaccount") {
            // digits only
            input = input.replace(/\D/g, "");

            // max length 18 digits (safe global standard)
            input = input.slice(0, 18);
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

          if (type === "email")
            input = input.replace(/[^a-zA-Z0-9@._-]/g, "").slice(0, 32);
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
            input = input.slice(0, 40);
          }

          if (type === "ifsc") {
            // uppercase only
            input = input.toUpperCase();

            // allow letters and numbers only
            input = input.replace(/[^A-Z0-9]/g, "");

            // max length 11
            input = input.slice(0, 11);
          }

          if (type === "name") {
            // allow alphabets and spaces only
            input = input.replace(/[^a-zA-Z\s]/g, "");

            // prevent multiple spaces
            input = input.replace(/\s+/g, " ");

            // max length 30
            input = input.slice(0, 30);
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
              <div className="flex gap-2 justify-between">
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
              <div
                className="flex items-center w-full rounded-[10px] overflow-hidden"
                style={{
                  minHeight: 52,
                  backgroundColor: "var(--color-white)",
                  border: `1px solid ${
                    hasError ? "var(--color-error)" : "rgba(0,0,0,0.4)"
                  }`,
                }}
              >
                {type === "phone" && (
                  <span className="pl-2 text-gray-500 font-medium">
                    {countryCode}
                  </span>
                )}

                <input
                  type={inputType}
                  value={value}
                  placeholder={placeholder}
                  onChange={handleChange}
                  className="flex-1 px-2 outline-none bg-transparent"
                />

                {type === "password" && (
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="px-3 text-gray-500"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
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
