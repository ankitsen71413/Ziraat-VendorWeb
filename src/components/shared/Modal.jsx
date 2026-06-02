import { useEffect } from "react";
import { X } from "lucide-react";

export default function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    if (!open) return;

    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "auto";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    // <div className="fixed inset-0 z-[999] flex items-center justify-center px-4 no-scrollbar">
    <div className="fixed inset-0 z-[200] flex items-center justify-center px-4 pt-10 overflow-y-auto">
      {/* Overlay */}
      <div onClick={onClose} className="absolute inset-0 bg-black/40" />

      {/* Modal Box */}
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-black/5">
        {/* <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-black/5"> */}
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="text-lg  text-[var(--color-black)]">{title}</h2>

          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-gray-100 active:scale-95 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content (NO scroll here) */}
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}
