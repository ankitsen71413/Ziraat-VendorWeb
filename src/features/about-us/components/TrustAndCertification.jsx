import React from "react";
import { ShieldCheck, ClipboardCheck, FlaskConical, Leaf } from "lucide-react";
import ContentWrapper from "@/components/shared/ContentWrapper";

export default function TrustAndCertification() {
  const certifications = [
    {
      label: "CIB & RC Approved",
      desc: "Registered under Central Insecticides Board & Registration Committee",
      icon: ClipboardCheck,
      color: "var(--color-primary)",
    },
    {
      label: "ISO Certified",
      desc: "Quality management systems verified by ISO standards",
      icon: ShieldCheck,
      color: "var(--color-secondary)",
    },
    {
      label: "Lab Tested",
      desc: "Each batch tested for formulation accuracy & safety",
      icon: FlaskConical,
      color: "var(--color-primary)",
    },
    {
      label: "Eco-Safe Formulation",
      desc: "Designed to minimize environmental and crop impact",
      icon: Leaf,
      color: "var(--color-secondary)",
    },
  ];

  const compliances = [
    "CIB & RC (India)",
    "Ministry of Agriculture",
    "ISO 9001 Quality Systems",
    "WHO Pesticide Safety Guidelines",
    "Government Licenced Sellers",
  ];

  return (
    <section
      className="bg-[var(--color-black-hover)]
                 py-6 sm:py-12
                 border border-[var(--color-gray)]
                 shadow-sm
                 space-y-16"
    >
      {/* ================= HEADER ================= */}
      <ContentWrapper>
        <div className="text-center">
          <div
            className="
    mb-5 w-16 h-16 mx-auto
    flex items-center justify-center
    bg-[var(--color-primary)]/10
    rounded-full
  "
          >
            <ShieldCheck size={28} className="text-[var(--color-primary)]" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--color-black)]">
            Certifications & Regulatory Compliance
          </h2>

          <p className="text-sm sm:text-base text-gray-600 mt-3 leading-relaxed">
            Ziraat operates under strict regulatory frameworks to ensure every
            pesticide product meets government safety norms, quality standards,
            and responsible agricultural practices.
          </p>
        </div>

        {/* ================= CERTIFICATION CARDS ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex flex-col items-center text-center
                         p-6 rounded-2xl
                         border border-[var(--color-gray)]
                         bg-[var(--color-light)]"
              >
                <div
                  className="w-14 h-14 flex items-center justify-center
                           rounded-2xl mb-4"
                  style={{ backgroundColor: `${item.color}20` }}
                >
                  <Icon size={24} style={{ color: item.color }} />
                </div>

                <h3 className="text-sm font-semibold text-[var(--color-black)] mb-2">
                  {item.label}
                </h3>

                <p className="text-xs text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* ================= DIVIDER ================= */}
        <div className="flex items-center gap-4 mt-10 mb-2">
          <div className="flex-1 h-px bg-[var(--color-gray)]" />
          <span className="text-xs uppercase tracking-wide text-gray-500">
            Regulatory Trust
          </span>
          <div className="flex-1 h-px bg-[var(--color-gray)]" />
        </div>

        {/* ================= TRUST STRIP ================= */}
        <div className="text-center max-w-4xl mx-auto">
          <p className="text-sm sm:text-base font-medium text-[var(--color-black)] mb-6">
            Trusted & Compliant With Recognized Authorities
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {compliances.map((item) => (
              <span
                key={item}
                className="px-4 py-2 rounded-full
                         border border-[var(--color-gray)]
                         bg-[var(--color-white)]
                         text-xs sm:text-sm
                         font-medium
                         text-[var(--color-black)]"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Supporting note */}
          <p className="text-xs text-gray-500 mt-6 leading-relaxed">
            All pesticide listings on Ziraat are verified against official
            government registrations and manufacturer documentation before being
            made available to farmers.
          </p>
        </div>
      </ContentWrapper>
    </section>
  );
}
