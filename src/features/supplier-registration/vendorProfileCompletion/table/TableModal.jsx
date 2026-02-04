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
    <div className="flex justify-between items-center md:px-8 py-4  bg-[var(--color-white)] sticky top-0 z-10">
      <h3 className="text-xl font-bold text-[var(--color-black)]">
        {title}
      </h3>

      
       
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