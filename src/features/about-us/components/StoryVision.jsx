import React from "react";
import { BookOpen } from "lucide-react";

export default function StoryVision() {
  return (
    <section className="flex justify-center">
      <div
        className="bg-[var(--color-white)]
                   rounded-3xl
                   p-6 sm:p-8
                   border border-[var(--color-gray)]
                   shadow-lg
                   max-w-3xl
                   text-center"
      >
        {/* Icon */}
        <div
          className="w-12 h-12 mx-auto mb-4
                     flex items-center justify-center
                     rounded-xl
                     bg-[var(--color-primary)]/10"
        >
          <BookOpen
            size={22}
            className="text-[var(--color-primary)]"
          />
        </div>

        {/* Heading */}
        <h2 className="text-xl sm:text-2xl font-medium text-[var(--color-primary)] mb-3">
          Our Story
        </h2>

        {/* Divider */}
        <div className="h-px w-16 mx-auto mb-4 bg-[var(--color-gray)]" />

        {/* Content */}
        <p className="text-sm sm:text-base text-[var(--color-black)] leading-relaxed">
          Ziraat began with a simple mission — to make trusted agricultural
          inputs accessible to every farmer. Today, we support farmers,
          agro-dealers, and distributors by delivering verified products
          and reliable farming knowledge.
        </p>
      </div>
    </section>
  );
}
