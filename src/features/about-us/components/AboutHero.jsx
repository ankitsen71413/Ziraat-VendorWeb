import React from "react";

export default function AboutHero() {
  return (
    <section
      className="relative w-full
                 overflow-x-hidden
                 bg-[var(--color-light)]
                 sm:h-[420px] lg:h-[520px]"
    >
      {/* Background Image (desktop only) */}
      <img
        src="/assets/images/aboutus.png"
        alt="Ziraat agriculture platform"
        className="hidden sm:block absolute inset-0 w-full h-full object-cover"
      />

      {/* Soft overlay */}
      <div className="hidden sm:block absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div
          className="max-w-4xl mx-auto
                     px-6 sm:px-8
                     text-center sm:text-left"
        >
          {/* Badge */}
          <span
            className="inline-flex items-center px-5 py-1.5 mb-6
                       rounded-full text-xs font-semibold
                       bg-[var(--color-primary)]
                       text-white"
          >
            Trusted Agriculture Platform
          </span>

          {/* Title */}
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl
                       font-bold
                       text-[var(--color-black)]
                       sm:text-white
                       leading-tight mb-4"
          >
            About Ziraat
          </h1>

          {/* Description */}
          <p
            className="text-sm sm:text-base
                       text-[var(--color-black)]/80
                       sm:text-white/90
                       leading-relaxed"
          >
            Ziraat is a modern agriculture platform empowering farmers with
            certified pesticide solutions, expert guidance, and transparent
            access to crop-protection products. We combine agricultural science
            with digital convenience to support safer farming and sustainable
            yields.
          </p>
        </div>
      </div>
    </section>
  );
}
