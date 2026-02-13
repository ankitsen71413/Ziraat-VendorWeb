import React from "react";
import { Factory, ShieldCheck, Clipboard, Truck, Leaf } from "lucide-react";
import ContentWrapper from "@/components/shared/ContentWrapper";

const steps = [
  {
    title: "Certified Manufacturing",
    desc: "Products are sourced only from government-licenced and audited manufacturers.",

    icon: Factory,
  },
  {
    title: "Quality Testing",
    desc: "Each batch undergoes laboratory-level quality and safety testing.",

    icon: ShieldCheck,
  },
  {
    title: "Compliance Verification",
    desc: "All products are verified against regulatory authorities.",

    icon: Clipboard,
  },
  {
    title: "Secure Distribution",
    desc: "Products are transported via approved and traceable logistics.",

    icon: Truck,
  },
  {
    title: "Safe Farm Usage",
    desc: "Clear usage instructions are provided for every product.",

    icon: Leaf,
  },
];

export default function ProductLifecycle() {
  return (
    <ContentWrapper>
      <section className="bg-[var(--color-white)] rounded-3xl py-6 sm:py-10 ">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-semibold text-[var(--color-black)]">
            Product Quality Lifecycle
          </h2>
          <p className="text-sm text-[var(--color-gray-dark)] mt-3 max-w-2xl mx-auto">
            From manufacturing to farm usage, every product follows a structured
            quality lifecycle to ensure safety, compliance, and effectiveness.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="relative p-6 rounded-2xl border border-[var(--color-gray)]
                         bg-[var(--color-white)] text-center"
              >
                {/* Icon (Centered) */}
                <div className="mx-auto w-14 h-14 flex items-center justify-center rounded-2xl mb-6 bg-[var(--color-primary)]/10">
                  <Icon size={26} className="text-[var(--color-secondary)]" />
                </div>

                {/* Title */}
                <h3 className="text-sm font-semibold text-[var(--color-black)] mb-3">
                  {step.title}
                </h3>

                {/* Main Description */}
                <p className="text-xs leading-relaxed text-[var(--color-gray-dark)] mb-2">
                  {step.desc}
                </p>

                {/* Divider */}
                <div className="mt-5 mx-auto w-10 h-px bg-[var(--color-primary)]/40" />
              </div>
            );
          })}
        </div>
      </section>
    </ContentWrapper>
  );
}
