import ContentWrapper from "@/components/shared/ContentWrapper";

const VendorFooter = () => {
  return (
    <footer
      className="w-full"
      style={{
        backgroundColor: "var(--color-white)",
        borderTop: "1px solid var(--color-gray)",
      }}
    >
      {/* 🔹 Mandatory Legal Disclaimer */}
      <div
        className="w-full py-3 px-4 text-xs sm:text-sm text-center"
        style={{
          backgroundColor: "var(--color-muted)",
          color: "var(--color-black)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <p className="max-w-6xl mx-auto leading-relaxed">
          <strong style={{ color: "var(--color-primary)" }}>ZIRAAT</strong> is a
          technology platform. Sale and supply of fertilizers and pesticides is
          carried out by licensed vendors in compliance with the Insecticides
          Act, 1968 and Fertilizer Control Order, 1985. Use pesticides strictly
          as per label instructions and expert advice.
        </p>
      </div>

      {/* 🔹 Main Footer */}
      <div className="py-4">
        <ContentWrapper>
          <div className="px-4 flex flex-col md:flex-row items-center justify-between gap-3 text-sm">
            <p
              className="text-center md:text-left flex flex-col sm:flex-row items-center gap-1"
              style={{ color: "var(--color-black)" }}
            >
              <span>
                © {new Date().getFullYear()} Ziraat. All rights reserved
              </span>

              <span className="hidden sm:inline">|</span>

              <span
                className="font-medium"
                style={{ color: "var(--color-secondary)" }}
              >
                Designed by{" "}
                <span
                  className="hover:underline cursor-pointer"
                  style={{ color: "var(--color-primary)" }}
                >
                  CodeStrix Software Solutions
                </span>
              </span>
            </p>

            <nav
              className="flex flex-wrap items-center justify-center gap-4"
              style={{ color: "var(--color-black)" }}
              aria-label="Footer navigation"
            >
              <a href="/terms" className="hover:underline">
                Terms
              </a>
              <a href="/privacy" className="hover:underline">
                Privacy
              </a>
              <a href="/faq" className="hover:underline">
                FAQs
              </a>
            </nav>
          </div>
        </ContentWrapper>
      </div>
    </footer>
  );
};

export default VendorFooter;
