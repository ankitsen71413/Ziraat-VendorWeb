import { Link } from "react-router-dom";

export default function ProfileGatePage({ completedCount, licenseCompleted }) {
  const completionPercent = Math.round((completedCount / 6) * 100);

  return (
    <div
      className="
        min-h-[70vh]
        flex items-center justify-center
        px-4 sm:px-6
        bg-[var(--color-white)]
      "
    >
      <div
        className="
          w-full max-w-sm
          text-center
          rounded-xl
          px-6 py-7
          sm:px-8 sm:py-8
          border border-[var(--color-gray)]
        "
      >
        <h1 className="text-lg sm:text-xl font-semibold text-[var(--color-black)]">
          Complete your profile
        </h1>

        <p className="mt-3 text-sm text-[var(--color-black)] opacity-80 leading-relaxed">
          To add products, your profile must be at least{" "}
          <strong>70% complete</strong> and include a{" "}
          <strong>valid license</strong>.
        </p>

        {/* Progress */}
        <div className="mt-5">
          <div className="w-full h-1.5 rounded-full bg-[var(--color-gray)] overflow-hidden">
            <div
              className="h-full transition-all"
              style={{
                width: `${completionPercent}%`,
                backgroundColor: "var(--color-primary)",
              }}
            />
          </div>

          <p className="mt-2 text-xs text-[var(--color-black)] opacity-70">
            {completionPercent}% completed
          </p>

          {!licenseCompleted && (
            <p className="mt-2 text-xs text-[var(--color-error)]">
              License information is still required
            </p>
          )}
        </div>

        {/* CTA */}
        <Link
          to="/supplier-profile"
          className="
            mt-6 inline-flex items-center justify-center
            px-5 py-2.5
            rounded-lg
            bg-[var(--color-primary)]
            text-sm font-medium text-white
            hover:bg-[var(--color-primary-hover)]
            transition
            w-full
          "
        >
          Continue setup
        </Link>

        <p className="mt-3 text-[11px] text-[var(--color-black)] opacity-60">
          You’ll be able to add products once the requirements are met
        </p>
      </div>
    </div>
  );
}
