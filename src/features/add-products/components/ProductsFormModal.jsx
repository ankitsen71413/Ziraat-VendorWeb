export default function ProductFormModal({ children, onClose }) {
  return (
    <div className="fixed inset-0 bg-[var(--color-overlay)] flex items-center justify-center z-50">
      <div className="relative">
        {children}
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 bg-[var(--color-white)] rounded-full px-2 py-1 shadow"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
