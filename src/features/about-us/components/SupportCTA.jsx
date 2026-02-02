import React from "react";
import { Headphones, ArrowRight } from "lucide-react";
import ContentWrapper from "@/components/shared/ContentWrapper";

export default function SupportCTA() {
  return (
    <section className="relative overflow-hidden py-6 sm:py-10 text-white bg-[var(--color-primary)]">
      {/* Soft background accents */}
      <ContentWrapper>
        <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-white/20 via-transparent to-black/20" />

        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Content */}
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/15">
                <Headphones size={20} />
              </div>
              <span className="text-xs font-semibold tracking-wide uppercase opacity-90">
                Farmer Support
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-semibold mb-3 leading-snug">
              Supporting Farmers at Every Step
            </h2>

            <p className="text-sm sm:text-base opacity-90 leading-relaxed">
              Our agriculture experts guide farmers in selecting the right
              pesticide, understanding safe application methods, and improving
              crop outcomes with confidence.
            </p>
          </div>

          {/* CTA */}
          <div className="flex items-start lg:items-center">
            <button
              className="inline-flex items-center gap-2 rounded-2xl
                       bg-white text-[var(--color-primary)]
                       px-5 py-3 text-sm font-semibold
                       shadow-sm transition
                       hover:bg-white/90"
            >
              Talk to an Expert
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}
