// import { useState } from "react";
// import { Controller } from "react-hook-form";
// import { Eye, EyeOff } from "lucide-react";

// /**
//  * Props:
//  *  - control
//  *  - name
//  *  - label
//  *  - type?: "text" | "email" | "password" | "phone"
//  *  - optional?: boolean
//  *  - defaultValue?: string
//  *  - error?: any
//  *  - keyboardType?: string
//  */
// export default function FormInput({
//   control,
//   name,
//   label,
//   type = "text",
//   optional = false,
//   defaultValue = "",
//   error,
//   keyboardType,
//   ...props
// }) {
//   const [showPassword, setShowPassword] = useState(false);

//   const isSecure = type === "password";

//   return (
//     <Controller
//       control={control}
//       name={name}
//       defaultValue={defaultValue}
//       render={({
//         field: { onChange, value, onBlur },
//         fieldState: { error: fieldError },
//       }) => {
//         const liveError = fieldError || error;
//         const showError = Boolean(liveError?.message);

//         const resolvedKeyboard = keyboardType
//           ? keyboardType
//           : type === "email"
//           ? "email"
//           : type === "phone"
//           ? "tel"
//           : "text";

//         return (
//           <div className="flex flex-col gap-1.5">
//             {/* Label */}
//             <label className="text-sm font-medium text-gray-800">
//               {label}
//               {!optional && (
//                 <span className="ml-1 text-red-500">*</span>
//               )}
//             </label>

//             {/* Input */}
//             <div className="relative">
//               <input
//                 type={
//                   isSecure && !showPassword
//                     ? "password"
//                     : resolvedKeyboard
//                 }
//                 value={value || ""}
//                 onBlur={onBlur}
//                 onChange={(e) => {
//                   const text = e.target.value;
//                   const isNumericOnly =
//                     resolvedKeyboard === "tel" ||
//                     resolvedKeyboard === "numeric";

//                   onChange(
//                     isNumericOnly ? text.replace(/\D/g, "") : text
//                   );
//                 }}
//                 className={`
//                   w-full rounded-md border bg-white px-3 py-2 text-sm text-gray-900
//                   focus:outline-none focus:ring-2 transition-colors
//                   ${
//                     showError
//                       ? "border-red-500 focus:ring-red-500/30"
//                       : "border-gray-300 hover:border-gray-400 focus:border-primary focus:ring-primary/30"
//                   }
//                   ${isSecure ? "pr-10" : ""}
//                 `}
//                 {...props}
//               />

//               {/* Password toggle */}
//               {isSecure && (
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword((p) => !p)}
//                   className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
//                   tabIndex={-1}
//                 >
//                   {showPassword ? (
//                     <EyeOff className="h-4 w-4" />
//                   ) : (
//                     <Eye className="h-4 w-4" />
//                   )}
//                 </button>
//               )}
//             </div>

//             {/* Error */}
//             {showError && (
//               <p className="text-xs text-red-500 mt-1">
//                 {liveError.message}
//               </p>
//             )}
//           </div>
//         );
//       }}
//     />
//   );
// }
