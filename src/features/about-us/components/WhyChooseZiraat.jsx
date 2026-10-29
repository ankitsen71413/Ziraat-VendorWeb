import React from "react";
import {
  ShieldCheck,
  Users,
  Tractor,
  Leaf,
  ClipboardCheck,
  Factory,
} from "lucide-react";
import ContentWrapper from "@/components/shared/ContentWrapper";
import appQR from "../../../../public/assets/images/appQR.jpeg";

const reasons = [
  {
    title: "Certified & Compliant Products",
    desc: "All pesticides are government-approved and verified under CIB & RC norms with complete batch traceability.",
    meta: "100% Regulatory Compliance",
    icon: ShieldCheck,
    color: "var(--color-primary)",
  },
  {
    title: "Trusted by Farmers Nationwide",
    desc: "Serving small, medium, and large-scale farmers across multiple agricultural regions in India.",
    meta: "50,000+ Farmers Served",
    icon: Users,
    color: "var(--color-secondary)",
  },
  {
    title: "Scientifically Backed Agriculture",
    desc: "Products developed and recommended using modern agri-science blended with practical field knowledge.",
    meta: "Expert-Led Guidance",
    icon: Tractor,
    color: "var(--color-primary)",
  },
  {
    title: "Safe & Sustainable Practices",
    desc: "Encouraging responsible pesticide use to protect crops, soil health, and long-term farm productivity.",
    meta: "Eco-Safe Formulations",
    icon: Leaf,
    color: "var(--color-secondary)",
  },
  {
    title: "Verified Supply Chain",
    desc: "Sourced directly from licenced manufacturers and distributed through approved storage & logistics channels.",
    meta: "Manufacturer Verified",
    icon: Factory,
    color: "var(--color-primary)",
  },
  {
    title: "Transparent Information",
    desc: "Clear dosage, application instructions, and safety guidelines provided with every product.",
    meta: "Farmer-Friendly Labels",
    icon: ClipboardCheck,
    color: "var(--color-secondary)",
  },
];

export default function WhyChooseZiraat() {
  return (
    <ContentWrapper>
      <section className="bg-[var(--color-white)] py-12 sm:py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--color-black)]">
            Why Farmers & Partners Trust{" "}
            <span className="text-[var(--color-secondary)]">Ziraat</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-3">
            Built on compliance, quality assurance, and a deep understanding of
            Indian agriculture
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ">
          {reasons.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-[var(--color-white)]
                         rounded-2xl cs-card
                         text-center"
              >
                {/* Centered Icon */}
                <div
                  className="mx-auto w-14 h-14 flex items-center justify-center
                           rounded-2xl "
                  style={{ backgroundColor: `${item.color}20` }}
                >
                  <Icon size={24} style={{ color: item.color }} />
                </div>

                {/* Title */}
                <h3 className="text-sm font-semibold text-[var(--color-black)] mb-2">
                  {item.title}
                </h3>

                {/* Meta */}
                <p
                  className="text-xs font-medium mb-3"
                  style={{ color: item.color }}
                >
                  {item.meta}
                </p>

                {/* Description */}
                <p className="text-xs text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* User App QR */}
        <div className="mt-12 flex flex-col items-center gap-6 rounded-2xl border border-[var(--color-gray)] bg-[var(--color-white)] p-6 text-center sm:flex-row sm:justify-center sm:gap-10 sm:text-left">
          <div className="shrink-0 rounded-2xl border border-[var(--color-gray)] bg-white p-3">
            <img
              src={appQR}
              alt="Scan to open the Ziraat user app"
              className="h-36 w-36 object-contain sm:h-44 sm:w-44"
              loading="lazy"
            />
          </div>

          <div className="max-w-md">
            <h3 className="text-lg font-semibold text-[var(--color-black)]">
              Shop on the{" "}
              <span className="text-[var(--color-secondary)]">Ziraat</span> App
            </h3>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              Scan this QR code with your phone to open our user app and buy
              certified agri products directly, with clear dosage and safety
              information on every product.
            </p>
          </div>
        </div>
      </section>
    </ContentWrapper>
  );
}
