import { X } from "lucide-react";

export default function HelpArticleModal({ open, onClose, article }) {
  if (!open || !article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">

      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className="
          relative z-10 w-full max-w-lg
          bg-white rounded-2xl shadow-xl
          animate-[fadeIn_.2s_ease-out]
        "
      >
        {/* Header */}
        <div className="flex justify-between items-start p-6 border-b">

          <h3 className="text-xl font-semibold text-[var(--color-black)]">
            {article.title}
          </h3>

          <button
            onClick={onClose}
            className="
              p-2 rounded-full
              hover:bg-gray-100
              transition
            "
          >
            <X size={20} />
          </button>

        </div>

        {/* Content */}
        <div className="p-6 space-y-3">

          {article.content.map((item, index) => (
            <div key={index} className="flex gap-3 text-sm text-gray-600">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" />
              <p className="leading-relaxed">{item}</p>
            </div>
          ))}

        </div>

        {/* Footer */}
        <div className="p-6 pt-0">
          <button
            onClick={onClose}
            className="
              w-full py-3 rounded-lg
              bg-[var(--color-primary)] text-white
              hover:opacity-90 transition
            "
          >
            Got it
          </button>
        </div>

      </div>
    </div>
  );
}
