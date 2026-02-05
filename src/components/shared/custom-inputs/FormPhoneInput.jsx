// import { Controller, useFormContext } from "react-hook-form";
// import { TextField } from "@mui/material";
// import { SX } from "@/utils/muiSx";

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

//         return (
//           <div className="flex flex-col gap-1.5">
//             {/* Top label */}
//             <label className="text-sm font-medium text-gray-800">
//               {label}
//               {required && <span className="ml-1 text-red-500">*</span>}
//             </label>

//             <div className="flex gap-2 w-full">
//               {/* Country Code */}
//               <div className="w-[56px]">
//                 <TextField
//                   value={countryCode}
//                   fullWidth
//                   variant="outlined"
//                   sx={SX}
//                   InputProps={{ readOnly: true }}
//                 />
//               </div>

//               {/* Phone Input */}
//               <div className="flex-1">
//                 <TextField
//                   fullWidth
//                   required={required}
//                   value={phoneValue}
//                   error={!!errors}
//                   helperText={errors}
//                   variant="outlined"
//                   inputMode="numeric"
//                   InputLabelProps={{
//                     shrink: Boolean(phoneValue),
//                   }}
//                   onChange={(e) => {
//                     const digits = e.target.value.replace(/\D/g, "");
//                     field.onChange(digits);
//                   }}
//                   sx={SX}
//                 />
//               </div>
//             </div>
//           </div>
//         );
//       }}
//     />
//   );
// }
import { Controller, useFormContext } from "react-hook-form";

export default function FormPhoneInput({
  name,
  label,
  errors,
  required = false,
  countryCode = "+91",
}) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      defaultValue=""
      render={({ field }) => {
        const phoneValue = field.value || "";
        const hasError = !!errors;

        return (
          <div className="flex flex-col gap-1.5 w-full">
            {/* Label */}
            <label
              className="text-sm font-medium"
              style={{
                color: hasError ? "var(--color-error)" : "var(--color-black)",
              }}
            >
              {label}
              {required && (
                <span className="ml-1" style={{ color: "var(--color-error)" }}>
                  *
                </span>
              )}
            </label>

            <div
              className="flex w-full rounded-[10px] overflow-hidden"
              style={{
                minHeight: 52,
                backgroundColor: "var(--color-white)",
                border: `1px solid ${
                  hasError ? "var(--color-error)" : "var(--color-black)"
                }`,
              }}
            >
              {/* Country code with right border */}
              <span
                className="flex items-center px-3 font-medium"
                style={{
                  borderRight: `1px solid ${hasError ? "var(--color-error)" : "var(--color-black)"}`,
                  color: "var(--color-black)",
                }}
              >
                {countryCode}
              </span>

              {/* Phone input */}
              <input
                type="tel"
                value={phoneValue}
                placeholder={label}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, "");
                  field.onChange(digits);
                }}
                className="flex-1 outline-none px-3"
                style={{
                  color: "var(--color-black)",
                  fontSize: "0.95rem",
                  backgroundColor: "transparent",
                }}
              />
            </div>

            {/* Error text */}
            {hasError && (
              <span
                className="text-xs mt-1"
                style={{ color: "var(--color-error)" }}
              >
                {errors.message || errors}
              </span>
            )}
          </div>
        );
      }}
    />
  );
}
