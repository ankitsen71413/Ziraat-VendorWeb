import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export default function TableModal({ title, onClose, children }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return createPortal(
  <div
    className="
      fixed inset-0 z-[50]
      w-full h-full
      bg-[var(--color-white)]
      flex flex-col
      transition-all
      overflow-x-hidden
    "
  >
    {/* Header */}
    <div className="flex justify-between items-center md:px-8 py-4 border-b border-[var(--color-gray)] bg-[var(--color-white)] sticky top-0 z-10">
      <h3 className="text-xl font-bold text-[var(--color-black)]">
        {title}
      </h3>

      <button
        onClick={onClose}
        className="p-2 rounded-full text-[var(--color-black)] opacity-60 hover:opacity-100 hover:bg-[var(--color-black-hover)] transition-all flex items-center gap-2"
      >
        <span className="hidden sm:inline text-sm font-medium">Close</span>
        <X size={24} />
      </button>
    </div>

    {/* Scrollable Body */}
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-10 bg-[var(--color-white)]">
      <div className="max-w-7xl mx-auto w-full">
        {children}
      </div>
    </div>
  </div>,
  document.body
);

}