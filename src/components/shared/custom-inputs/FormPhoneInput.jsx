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
                color: "var(--color-black)",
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
                  hasError ? "var(--color-error)" : "rgba(0,0,0,0.4)"
                }`,
              }}
            >
              <span
                className="flex items-center pl-3 font-medium"
                style={{
                  borderRight: ` ${hasError ? "var(--color-error)" : "rgba(0,0,0,0.4)"}`,
                  color: "rgba(0,0,0,0.4",
                }}
              >
                {countryCode}
                {/* <span
                  style={{
                    color: "rgba(0,0,0,0.2",
                  }}
                >
                  |
                </span> */}
              </span>

              <input
                type="tel"
                value={phoneValue}
                placeholder={label}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, "");
                  field.onChange(digits);
                }}
                className="flex-1 outline-none px-2"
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
