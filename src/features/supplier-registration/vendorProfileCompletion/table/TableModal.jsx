import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export default function TableModal({ title, onClose, children }) {
  // 🔒 Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] w-screen h-screen bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Modal Content */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          w-full max-w-2xl 
          bg-[var(--color-white)] 
          rounded-2xl 
          shadow-2xl 
          border border-[var(--color-gray)]
          flex flex-col 
          max-h-[90vh]
          animate-in fade-in zoom-in-95 duration-200
        "
      >
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-[var(--color-gray)]">
          <h3 className="text-lg font-bold text-[var(--color-black)]">
            {title}
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-[var(--color-black)] opacity-60 hover:opacity-100 hover:bg-[var(--color-black-hover)] transition-all"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>,
    document.body // 👈 Renders outside parent containers to ensure full-screen coverage
  );
}