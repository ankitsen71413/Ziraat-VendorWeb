import React from "react";

const stats = [
  { label: "Farmers Served", value: "50,000+" },
  { label: "Pesticide Products", value: "600+" },
  { label: "Agro Partners", value: "120+" },
  { label: "Years of Trust", value: "10+" },
];

export default function ImpactStats() {
  return (
    <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {stats.map((item) => (
        <div
          key={item.label}
          className="bg-[var(--color-white)] rounded-2xl p-5 border border-[var(--color-gray)] shadow-lg text-center"
        >
          <h3 className="text-2xl font-semibold text-[var(--color-primary)]">
            {item.value}
          </h3>
          <p className="text-xs text-gray-600 mt-1">{item.label}</p>
        </div>
      ))}
    </section>
  );
}
