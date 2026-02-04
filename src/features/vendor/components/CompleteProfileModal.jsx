import { Link } from "react-router-dom";

export default function CompleteProfileModal({
  completedCount,
  licenseCompleted,
}) {
  const completionPercent = Math.round((completedCount / 6) * 100);

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center px-4">
      <div className="bg-white rounded-lg w-full max-w-md p-6 shadow-lg text-center">
        <h2 className="text-lg font-semibold mb-2">Complete Your Profile</h2>

        <p className="text-gray-600 mb-5">
          Complete your profile to at least <strong>70%</strong> and submit a{" "}
          <strong>valid license</strong> to unlock all features, including
          dashboard access and product management.
        </p>

        {/* Progress bar */}
        <div className="mb-4">
          <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
            <div
              className="h-full transition-all"
              style={{
                width: `${completionPercent}%`,
                backgroundColor: "var(--color-secondary)",
              }}
            />
          </div>

          <p className="mt-2 text-sm text-gray-700">
            {completionPercent}% completed
          </p>

          {!licenseCompleted && (
            <p className="mt-1 text-xs text-[var(--color-secondary)]">
              License information is still required
            </p>
          )}
        </div>

        {/* CTA */}
        <div className="flex justify-end">
          <Link
            to="/supplier-profile"
            className="px-4 py-2 rounded bg-primary text-white"
          >
            Complete Now
          </Link>
        </div>
      </div>
    </div>
  );
}
