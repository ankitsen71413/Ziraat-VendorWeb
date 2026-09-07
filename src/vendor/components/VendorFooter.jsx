import ContentWrapper from "@/components/shared/ContentWrapper";
import { useNavigate } from "react-router-dom";

const VendorFooter = () => {
  const navigate = useNavigate();
  return (
    <footer
      className="w-full"
      style={{
        backgroundColor: "var(--color-white)",
        borderTop: "1px solid var(--color-gray)",
      }}
    >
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
              <button
                type="button"
                onClick={() => navigate("/terms")}
                className="hover:underline"
              >
                Terms
              </button>
              <button
                type="button"
                onClick={() => navigate("/privacy")}
                className="hover:underline"
              >
                Privacy
              </button>
              <button
                type="button"
                onClick={() => navigate("/faq")}
                className="hover:underline"
              >
                FAQs
              </button>
            </nav>
          </div>
        </ContentWrapper>
      </div>
    </footer>
  );
};

export default VendorFooter;
