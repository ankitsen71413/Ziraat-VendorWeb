// export default function ProductFormInput({
//   name,
//   label,
//   type = "price",
//   value,
//   onChange,
//   error,
//   required = false,
// }) {
//   const limits = {
//     price: { min: 1, max: 900000 },
//     discountPrice: { min: 0, max: 900000 },
//     quantity: { min: 1, max: 9000 },
//   };

//   const { min, max } = limits[type];

//   const handleChange = (e) => {
//     let input = e.target.value;

//     if (input.includes("-")) return;

//     if (type === "quantity") {
//       input = input.replace(/\D/g, "");
//     } else {
//       input = input.replace(/[^0-9.]/g, "");

//       const parts = input.split(".");

//       if (parts.length > 2) {
//         input = parts[0] + "." + parts[1];
//       }

//       if (parts[1]?.length > 3) {
//         input = parts[0] + "." + parts[1].slice(0, 3);
//       }
//     }

//     // ✅ remove leading zeros
//     if (input.length > 1) {
//       input = input.replace(/^0+(?=\d)/, "");
//     }

//     if (input === "") {
//       onChange(name, "");
//       return;
//     }

//     const num = Number(input);

//     if (Number.isNaN(num)) return;

//     if (num > max) return;

//     onChange(name, input);
//   };

//   const handleBlur = () => {
//     if (value === "") return;

//     let num = Number(value);
//     if (Number.isNaN(num)) return;

//     if (num < min) num = min;
//     if (num > max) num = max;

//     onChange(name, num);
//   };

//   return (
//     <div className="flex flex-col gap-1.5 w-full">
//       {label && (
//         <label className="text-sm font-medium text-[var(--color-black)]">
//           {label}
//           {required && (
//             <span className="ml-1 text-[var(--color-error)]">*</span>
//           )}
//         </label>
//       )}

//       <div
//         className="flex items-center w-full rounded-[10px]"
//         style={{
//           minHeight: 52,
//           backgroundColor: "var(--color-white)",
//           border: `1px solid ${
//             error ? "var(--color-error)" : "rgba(0,0,0,0.4)"
//           }`,
//         }}
//       >
//         <input
//           type="text"
//           value={value ?? ""}
//           placeholder={label}
//           inputMode={type === "quantity" ? "numeric" : "decimal"}
//           onChange={handleChange}
//           onBlur={handleBlur}
//           className="flex-1 px-3 outline-none bg-transparent"
//         />
//       </div>

//       {error && (
//         <span className="text-xs text-[var(--color-error)]">{error}</span>
//       )}
//     </div>
//   );
// }
export default function ProductFormInput({
  name,
  label,
  type = "price",
  value,
  onChange,
  error,
  required = false,
}) {
  const limits = {
    price: { min: 1, max: 900000 },
    percentage: { min: 0, max: 100 },
    quantity: { min: 1, max: 9000 },
  };

  const { min, max } = limits[type] || { min: 0, max: Infinity };

  const handleChange = (e) => {
    let input = e.target.value;

    if (input.includes("-")) return;

    input = input.replace(/[^0-9.]/g, "");

    const parts = input.split(".");
    if (parts.length > 2) {
      input = parts[0] + "." + parts[1];
    }

    if (parts[1]?.length > 2) {
      input = parts[0] + "." + parts[1].slice(0, 2);
    }

    if (input.length > 1) {
      input = input.replace(/^0+(?=\d)/, "");
    }

    if (input === "") {
      onChange(name, "");
      return;
    }

    const num = Number(input);
    if (Number.isNaN(num)) return;
    if (num > max) return;

    onChange(name, input);
  };

  const handleBlur = () => {
    if (value === "") return;

    let num = Number(value);
    if (num < min) num = min;
    if (num > max) num = max;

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
