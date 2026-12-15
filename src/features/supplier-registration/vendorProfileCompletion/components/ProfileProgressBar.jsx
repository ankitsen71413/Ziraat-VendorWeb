import {
  CheckCircle2,
  Circle,
  AlertCircle,
  ArrowRight,
  XCircle,
  X,
  MapPin,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function VendorProfileProgressBar({
  progress = 0,
  missingSections = [],
  completedSections = [],
  verificationStatus = "Inactive",
  rejectionReason = "",
  onSubmitForVerification,
  isSubmittingVerification = false,
  onSetCoverageArea,
}) {
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const [showIncompleteModal, setShowIncompleteModal] = useState(false);
  const [showRejectionModal, setShowRejectionModal] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedProgress(progress), 200);
    return () => clearTimeout(timer);
  }, [progress]);

  const allSections = [...completedSections, ...missingSections];
  const isComplete = progress === 100;

  const isVerified = verificationStatus === "Active";
  const isUnpaid = verificationStatus === "Unpaid";
  const isUnderVerification = verificationStatus === "UnderVerification";
  const isRejected = verificationStatus === "Rejected";
  const isDisabled = verificationStatus === "Disabled";

  let statusTitle = "Complete your profile";
  let statusSubtitle = `${missingSections.length} ${
    missingSections.length === 1 ? "step" : "steps"
  } left`;

  if (isVerified) {
    statusTitle = "Profile Verified";
    statusSubtitle = "Your shop is verified and active.";
  } else if (isUnpaid) {
    statusTitle = "Onboarding Fee Required";
    statusSubtitle =
      "Your profile is approved. Pay the one-time ₹4,999 onboarding fee to activate your shop.";
  } else if (isUnderVerification) {
    statusTitle = "Under Verification";
    statusSubtitle = "Your profile has been submitted and is under admin review.";
  } else if (isRejected) {
    statusTitle = "Rejected";
    statusSubtitle = "Your profile verification was rejected. Please review the reason and re-submit.";
  } else if (isDisabled) {
    statusTitle = "Profile Disabled";
    statusSubtitle = "Please contact support for more details.";
  } else if (isComplete) {
    statusTitle = "Verification Needed";
    statusSubtitle = "All details completed. Submit your profile for verification.";
  }

  const handleSubmitClick = () => {
    if (!isComplete) {
      setShowIncompleteModal(true);
      return;
    }
    if (onSubmitForVerification && !isSubmittingVerification) {
      onSubmitForVerification();
    }
  };

  const size = 100;
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (animatedProgress / 100) * circumference;

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm transition-shadow duration-300">
      <div className="p-6 md:p-8">
        <div className="flex flex-row items-center justify-between gap-4 mb-6 md:mb-10">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-lg md:text-2xl font-bold text-slate-900 leading-tight">
                {statusTitle}
              </h2>
              {!isVerified && !isUnpaid && !isUnderVerification && !isDisabled && (
                <button
                  type="button"
                  onClick={handleSubmitClick}
                  disabled={isSubmittingVerification}
                  aria-disabled={!isComplete}
                  className={`px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-semibold transition-colors ${
                    isComplete
                      ? "bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
                      : "bg-slate-200 text-slate-500 border border-slate-300 cursor-pointer opacity-80"
                  }`}
                >
                  {isSubmittingVerification ? "Submitting..." : "Submit for verification"}
                </button>
              )}
              {isRejected && (
                <button
                  type="button"
                  onClick={() => setShowRejectionModal(true)}
                  className="px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-semibold bg-red-100 hover:bg-red-200 text-red-700 border border-red-200 transition-colors cursor-pointer"
                >
                  Reason of Rejection
                </button>
              )}
              {isUnderVerification && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
                  Under Verification
                </span>
              )}
            </div>
            <p className="text-[12px] md:text-base text-slate-500 font-medium leading-tight">
              {statusSubtitle}
            </p>
          </div>

          <div className="relative flex items-center justify-center shrink-0">
            <svg
              viewBox={`0 0 ${size} ${size}`}
              className="w-16 h-16 md:w-24 md:h-24 transform -rotate-90"
            >
              <circle
                cx="50%"
                cy="50%"
                r={radius}
                className="stroke-slate-100"
                strokeWidth="6"
                fill="transparent"
              />
              <circle
                cx="50%"
                cy="50%"
                r={radius}
                style={{
                  strokeDashoffset,
                  stroke: isComplete ? "#10b981" : "var(--color-secondary)",
                }}
                className={`transition-all duration-1000 ease-out }`}
                strokeWidth="6"
                strokeDasharray={circumference}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <span className="absolute text-sm md:text-xl font-black text-slate-800">
              {Math.round(animatedProgress)}%
            </span>
          </div>
        </div>

        {/* Checklist Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
          {allSections.map((section) => {
            const isDone = completedSections.includes(section);
            const formattedName = section
              .toLowerCase()
              .replace(/_/g, " ")
              .replace(/\b\w/g, (c) => c.toUpperCase());

            return (
              <div
                key={section}
                className={`flex items-center justify-between p-3 rounded-xl border transition-all duration-200 ${"bg-emerald-50/40 border-emerald-100"}`}
              >
                <div className="flex items-center gap-3">
                  {isDone ? (
                    <div className="bg-emerald-500 rounded-full p-0.5">
                      <CheckCircle2
                        className="w-4 h-4 text-white"
                        strokeWidth={3}
                      />
                    </div>
                  ) : (
                    <XCircle
                      className="w-5 h-5 text-[var(--color-error)]"
                      strokeWidth={2}
                    />
                  )}
                  <span
                    className={`text-sm font-semibold ${isDone ? "text-slate-800" : "text-slate-500"}`}
                  >
                    {formattedName}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {onSetCoverageArea && (
          <div className="mt-5">
            <button
              type="button"
              onClick={onSetCoverageArea}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors cursor-pointer shadow-sm"
            >
              <MapPin className="w-4 h-4" />
              <span>Set your Coverage Area</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Subtle Footer CTA */}
      {!isComplete && (
        <div className=" p-4 text-center">
          <p className="text-xs font-medium text-[var(--color-secondary)]">
            Pro Tip: Profiles with 100% completion receive 2x more inquiries.
          </p>
        </div>
      )}

      {showIncompleteModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setShowIncompleteModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-amber-600" />
                <h3 className="text-base font-bold text-slate-900">
                  Complete Your Profile First
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowIncompleteModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mb-3 text-sm text-slate-600">
              You need to complete the following details before submitting your profile for verification:
            </p>
            <ul className="mb-5 space-y-2">
              {missingSections.map((section) => {
                const label = section
                  .toLowerCase()
                  .replace(/_/g, " ")
                  .replace(/\b\w/g, (c) => c.toUpperCase());
                const isCoverage = section.toLowerCase() === "coverage";
                return (
                  <li
                    key={section}
                    className="flex items-center justify-between gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700"
                  >
                    <span className="flex items-center gap-2">
                      <XCircle className="h-4 w-4 shrink-0" />
                      <span>
                        {isCoverage
                          ? "Coverage Area (Set your coverage area first)"
                          : `${label} Details`}
                      </span>
                    </span>
                    {isCoverage && onSetCoverageArea && (
                      <button
                        type="button"
                        onClick={() => {
                          setShowIncompleteModal(false);
                          onSetCoverageArea();
                        }}
                        className="shrink-0 rounded-md bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-700"
                      >
                        Set Now
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowIncompleteModal(false)}
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
      {showRejectionModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setShowRejectionModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <XCircle className="h-5 w-5 text-red-600" />
                <h3 className="text-base font-bold text-slate-900">
                  Reason of Rejection
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowRejectionModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mb-5 whitespace-pre-wrap rounded-xl bg-red-50 p-4 text-sm text-red-800">
              {rejectionReason || "No reason provided."}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowRejectionModal(false)}
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
