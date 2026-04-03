// import { CheckCircle2, Store } from "lucide-react";

// export default function ReloginPopup({ open, onConfirm }) {
//   if (!open) return null;

//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center"
//       style={{ backgroundColor: "var(--color-overlay)" }}
//     >
//       <div
//         className="bg-white rounded-xl p-6 w-[90%] max-w-sm text-center"
//         style={{ color: "var(--color-black)" }}
//       >
//         {/* Icon */}
//         <div className="flex justify-center mb-4">
//           <div
//             className="flex items-center justify-center w-14 h-14 rounded-full"
//             style={{ backgroundColor: "var(--color-primary-soft, #f5f5f5)" }}
//           >
//             <Store
//               size={28}
//               style={{ color: "var(--color-primary)" }}
//               strokeWidth={1.8}
//             />
//           </div>
//         </div>

//         {/* Title */}
//         <h2 className="text-lg font-semibold mb-2">
//           Vendor Profile Registered
//         </h2>

//         {/* Description */}
//         <p className="text-sm opacity-70 mb-6 leading-relaxed">
//           Your profile is now registered as a vendor.
//           <br />
//           Please log in again to continue.
//         </p>

//         {/* Action */}
//         <button
//           onClick={onConfirm}
//           className="w-full px-5 py-2.5 rounded-md text-sm font-medium text-white transition"
//           style={{ backgroundColor: "var(--color-primary)" }}
//         >
//           Login again
//         </button>
//       </div>
//     </div>
//   );
// }
import { Store } from "lucide-react";

export default function ReloginPopup({
  open,
  onConfirm,
  title = "Vendor Profile Registered",
  description = (
    <>
      Your profile is now registered as a vendor.
      <br />
      Please log in again to continue.
    </>
  ),
  buttonText = "Login again",
  Icon = Store,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: "var(--color-overlay)" }}
    >
      <div
        className="bg-white rounded-xl p-6 w-[90%] max-w-sm text-center"
        style={{ color: "var(--color-black)" }}
      >
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div
            className="flex items-center justify-center w-14 h-14 rounded-full"
            style={{ backgroundColor: "var(--color-primary-soft, #f5f5f5)" }}
          >
            <Icon
              size={28}
              style={{ color: "var(--color-primary)" }}
              strokeWidth={1.8}
            />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-lg font-semibold mb-2">{title}</h2>

        {/* Description */}
        <p className="text-sm opacity-70 mb-6 leading-relaxed">{description}</p>

        {/* Action */}
        <button
          onClick={onConfirm}
          className="w-full px-5 py-2.5 rounded-md text-sm font-medium text-white transition"
          style={{ backgroundColor: "var(--color-primary)" }}
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
