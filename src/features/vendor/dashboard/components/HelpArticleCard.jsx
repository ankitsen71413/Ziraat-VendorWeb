import { ArrowRight } from "lucide-react";

export default function HelpArticleCard({ title, onClick }) {
  return (
    <div
      onClick={onClick}
      className="
        group
        border rounded-xl p-5
        cursor-pointer
        transition-all duration-200
        hover:-translate-y-1
        hover:shadow-md
        cs-card
        hover:border-[var(--color-secondary)]
        bg-[var(--color-white)]
      "
    >
      {/* Title */}
      <h4 className="font-medium text-[var(--color-black)] mb-2">
        {title}
      </h4>

      {/* CTA */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Read step-by-step guide
        </p>

        <ArrowRight
          size={16}
          className="text-[var(--color-secondary)] opacity-0 group-hover:opacity-100 transition"
        />
      </div>
    </div>
  );
}
