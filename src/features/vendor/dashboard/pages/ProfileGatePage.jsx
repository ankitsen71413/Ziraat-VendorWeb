import ContentWrapper from "@/components/shared/ContentWrapper";
import useIsMobile from "@/hooks/useInMobile";
import { ArrowRight } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function ProfileGatePage({
  completedCount,
  licenseCompleted,
  isModal = false,
}) {
  console.log(licenseCompleted, "licensecompleted...");

  const completionPercent = Math.round((completedCount / 6) * 100);
  const isMobile = useIsMobile();
  useEffect(() => {
    if (!isModal) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow || "";
    };
  }, [isModal]);

  const Wrapper = isModal ? "div" : ContentWrapper;

  return (
    <Wrapper
      className={
        isModal
          ? "fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          : ""
      }
    >
      <div
        className={`
          relative
          ${isModal ? "" : "min-h-screen lg:min-h-[80vh]"}
          flex items-center justify-center
          bg-[var(--color-white)]
          rounded-xl
          mb-4
        `}
      >
        {isMobile && !isModal && (
          <div className="absolute top-4 left-1">
            <img
              src="/assets/images/ziraat.jpeg"
              alt="ziraat"
              width={90}
              height={90}
            />
          </div>
        )}

        <div
          className={`
            w-full max-w-lg
            text-center px-4
            rounded-xl
            py-7 sm:py-8
            ${isMobile ? "" : "border border-[var(--color-gray)]"}
            bg-[var(--color-white)]
          `}
        >
          <h1 className="text-base sm:text-lg font-semibold text-[var(--color-black)]">
            Complete your profile
          </h1>

          <p className="mt-5 text-sm text-[var(--color-black)]">
            You're just a step away. Make sure your profile is{" "}
            <strong>70% complete</strong> and a <strong>Valid Licence</strong>{" "}
            is required to continue.
          </p>

          {/* Progress */}
          <div className="mt-5 px-2">
            <div className=" w-full h-1.5 rounded-full bg-[var(--color-gray)] overflow-hidden">
              <div
                className="h-full transition-all"
                style={{
                  width: `${completionPercent}%`,
                  backgroundColor: "var(--color-secondary)",
                }}
              />
            </div>

            <p className="mt-2 text-sm text-[var(--color-black)]">
              {completionPercent}% completed
            </p>

            {!licenseCompleted && (
              <p className="mt-2 text-[11px] sm:text-xs text-[var(--color-secondary)]">
                Licence information is still required
              </p>
            )}
          </div>

          {/* CTA */}
          <Link
            to="/supplier-profile"
            className="
              mt-6 mb-4
              inline-flex items-center gap-1
              text-md font-medium
              text-[var(--color-secondary)]
              underline underline-offset-5
              hover:text-[var(--color-secondary)]
              transition
            "
          >
            Continue setup
            <ArrowRight className="w-4 h-4" />
          </Link>

          <p className="mt-3 text-[11px] sm:text-[12px] text-[var(--color-black)]">
            Completing your profile will unlock all features, including full
            dashboard access, product listings, and other vendor tools.
          </p>
        </div>
      </div>
    </Wrapper>
  );
}
