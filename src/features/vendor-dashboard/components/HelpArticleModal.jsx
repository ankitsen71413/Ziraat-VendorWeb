import { X } from "lucide-react";

export default function HelpArticleModal({ open, onClose, article }) {
    if (!open || !article) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">

            <div className="absolute inset-0 bg-black/50" onClick={onClose} />


            <div className="relative bg-white rounded-xl w-full max-w-lg p-6 z-10 shadow-lg">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold">{article.title}</h3>

                    <button onClick={onClose} className="text-[var(--color-black)] hover:text-black">
                        <X size={22} />
                    </button>
                </div>

                <div className="text-[var(--color-black)] space-y-3 text-sm">
                    {article.content.map((item, index) => (
                        <p key={index}>• {item}</p>
                    ))}
                </div>
            </div>
        </div>
    );
}
