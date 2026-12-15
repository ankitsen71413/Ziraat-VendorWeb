import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { CreditCard, ArrowRight } from "lucide-react";
import axiosInstance from "@/api/client/axiosInstance";
import { useAuth } from "@/providers/AuthContext";

export default function OnboardingPaymentModal() {
  const navigate = useNavigate();
  const location = useLocation();
  const { userId } = useAuth();

  const isOnPaymentPage = location.pathname === "/onboarding-payment";

  const { data } = useQuery({
    queryKey: ["vendor-verification-status", userId],
    queryFn: async () => {
      const res = await axiosInstance.get("/api/vendors/verification-status");
      return res.data;
    },
    enabled: Boolean(userId),
    refetchOnWindowFocus: true,
    staleTime: 15000,
  });

  const isUnpaid =
    String(data?.status || "").toLowerCase() === "unpaid" && !isOnPaymentPage;

  useEffect(() => {
    if (!isUnpaid) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow || "";
    };
  }, [isUnpaid]);

  if (!isUnpaid) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-fee-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-6 md:p-7 shadow-2xl border border-slate-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <CreditCard className="h-5 w-5" />
          </div>
          <div>
            <h2
              id="onboarding-fee-modal-title"
              className="text-lg font-bold text-slate-900"
            >
              Onboarding Fee Payment Required
            </h2>
            <p className="text-xs font-medium text-emerald-700">
              One-time fee: ₹4,999
            </p>
          </div>
        </div>

        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p className="font-semibold text-slate-800">
            Congratulations! Your vendor profile has been approved.
          </p>
          <p>
            To activate your vendor account and start listing products on the
            platform, you need to complete a one-time onboarding fee payment of{" "}
            <strong className="text-slate-900">₹4,999</strong>.
          </p>
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => navigate("/onboarding-payment")}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary,#166534)] hover:opacity-95 px-5 py-3 text-sm font-semibold text-white transition cursor-pointer shadow-sm"
          >
            <span>Take Action</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
