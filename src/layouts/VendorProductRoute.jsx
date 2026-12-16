import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { Clock, ShieldAlert } from "lucide-react";
import axiosInstance from "@/api/client/axiosInstance";
import ContentWrapper from "@/components/shared/ContentWrapper";
import Spinner from "@/components/ui/Spinner";
import ProfileGatePage from "@/features/vendor/dashboard/pages/ProfileGatePage";
import AddedProducts from "@/features/vendor/products/pages/AddedProducts";
import { useVendorProfileCompletion } from "@/hooks/useVendorProfileCompletion";
import { useAuth } from "@/providers/AuthContext";

export default function VendorProductRoute() {
  const navigate = useNavigate();
  const { userId, vendorId, setVendorId } = useAuth();
  const { isLoading, allowed, status } = useVendorProfileCompletion();

  const { data: verificationData, isLoading: verificationLoading } = useQuery({
    queryKey: ["vendor-verification-status", userId],
    queryFn: async () => {
      const res = await axiosInstance.get("/api/vendors/verification-status");
      return res.data;
    },
    enabled: Boolean(userId),
    refetchOnWindowFocus: true,
    staleTime: 15000,
  });

  useEffect(() => {
    if (verificationData?.vendorId && Number(vendorId) !== Number(verificationData.vendorId)) {
      setVendorId(verificationData.vendorId);
    }
  }, [verificationData?.vendorId, vendorId, setVendorId]);

  if (isLoading || !status || verificationLoading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    );
  }

  const vendorStatus = String(verificationData?.status || "Inactive");
  const normalizedStatus = vendorStatus.toLowerCase();

  if (normalizedStatus === "underverification") {
    return (
      <ContentWrapper>
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pending-verification-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 md:p-7 shadow-2xl border border-slate-200 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
              <Clock className="h-6 w-6" />
            </div>
            <h2
              id="pending-verification-title"
              className="text-lg font-bold text-slate-900"
            >
              Profile Under Verification
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Your profile has been submitted successfully and is currently
              under review by our administration team. Once approved, you will
              be able to complete the onboarding payment and activate your
              vendor account.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => navigate("/supplier-profile")}
                className="w-full rounded-xl bg-[var(--color-primary,#166534)] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95 cursor-pointer"
              >
                View Profile Status
              </button>
            </div>
          </div>
        </div>
      </ContentWrapper>
    );
  }

  if (normalizedStatus === "unpaid") {
    // Global OnboardingPaymentModal in VendorLayout prompts payment & blocks access
    return (
      <ContentWrapper>
        <div className="flex min-h-[60vh] items-center justify-center p-6 text-center text-sm text-slate-500">
          Complete your ₹4,999 onboarding fee payment to unlock product
          management.
        </div>
      </ContentWrapper>
    );
  }

  if (normalizedStatus === "rejected") {
    return (
      <ContentWrapper>
        <div className="mx-auto max-w-md my-12 rounded-2xl border border-red-200 bg-white p-6 text-center shadow-sm">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-700">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">
            Profile Verification Rejected
          </h2>
          {verificationData?.rejectionReason && (
            <p className="mt-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {verificationData.rejectionReason}
            </p>
          )}
          <button
            type="button"
            onClick={() => navigate("/supplier-profile")}
            className="mt-5 w-full rounded-xl bg-[var(--color-primary,#166534)] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95 cursor-pointer"
          >
            Review &amp; Resubmit Profile
          </button>
        </div>
      </ContentWrapper>
    );
  }

  const isDisabledVendor =
    normalizedStatus === "disabled" ||
    (normalizedStatus === "active" && verificationData?.isActive === false);

  const canAccessProducts =
    isDisabledVendor || (allowed && normalizedStatus === "active");

  return canAccessProducts ? (
    <AddedProducts />
  ) : (
    <ProfileGatePage
      completedCount={status.completedCount}
      licenseCompleted={status.licenseCompleted}
    />
  );
}
