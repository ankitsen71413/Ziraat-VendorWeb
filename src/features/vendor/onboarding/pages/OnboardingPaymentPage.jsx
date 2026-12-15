import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import {
  CheckCircle2,
  CreditCard,
  Info,
  ShieldCheck,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import ContentWrapper from "@/components/shared/ContentWrapper";
import Spinner from "@/components/ui/Spinner";
import { useAuth } from "@/providers/AuthContext";
import { loadRazorpayCheckout } from "@/utils/loadRazorpay";
import {
  createOnboardingOrder,
  getOnboardingPaymentStatus,
  markOnboardingPaymentFailed,
  verifyOnboardingPayment,
} from "@/services/onboardingPayment.service";

export default function OnboardingPaymentPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { userId } = useAuth();

  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const { data: statusData, isLoading } = useQuery({
    queryKey: ["vendor-onboarding-payment-status", userId],
    queryFn: getOnboardingPaymentStatus,
    enabled: Boolean(userId),
    refetchOnWindowFocus: true,
  });

  const vendorStatus = String(statusData?.vendorStatus || "").toLowerCase();
  const isAlreadyActive = vendorStatus === "active" && statusData?.isActive;

  const handlePayNow = async () => {
    setErrorMessage("");
    setIsProcessing(true);

    let createdOrderId = null;
    try {
      const Razorpay = await loadRazorpayCheckout();
      const orderData = await createOnboardingOrder();
      createdOrderId = orderData.orderId;

      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "Ziraat",
        description: "Vendor Onboarding Fee (One-Time)",
        order_id: orderData.orderId,
        prefill: {
          name: orderData.vendorName || "",
          email: orderData.vendorEmail || "",
          contact: orderData.vendorPhone || "",
        },
        theme: {
          color: "#15803d",
        },
        handler: async (response) => {
          try {
            setIsProcessing(true);
            await verifyOnboardingPayment({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });

            await Promise.all([
              queryClient.invalidateQueries({
                queryKey: ["vendor-verification-status"],
              }),
              queryClient.invalidateQueries({
                queryKey: ["vendor-onboarding-payment-status"],
              }),
            ]);

            toast.success(
              "Payment verified! Your vendor account is now active."
            );
            navigate("/products", { replace: true });
          } catch (verifyErr) {
            const msg =
              verifyErr?.response?.data?.error ||
              "Payment verification failed. Please contact support or retry.";
            setErrorMessage(msg);
            toast.error(msg);
          } finally {
            setIsProcessing(false);
          }
        },
        modal: {
          ondismiss: async () => {
            if (createdOrderId) {
              try {
                await markOnboardingPaymentFailed({
                  razorpayOrderId: createdOrderId,
                  reason: "Checkout closed before completing payment.",
                });
              } catch {
                // ignore non-blocking failure log
              }
            }
            const msg =
              "Payment was cancelled. Complete the ₹4,999 onboarding fee to activate your account.";
            setErrorMessage(msg);
            toast.info(msg);
            setIsProcessing(false);
          },
        },
      };

      const rzp = new Razorpay(options);
      rzp.on("payment.failed", async (resp) => {
        const reason =
          resp?.error?.description ||
          resp?.error?.reason ||
          "Razorpay test payment failed.";
        if (createdOrderId) {
          try {
            await markOnboardingPaymentFailed({
              razorpayOrderId: createdOrderId,
              reason,
            });
          } catch {
            // ignore non-blocking failure log
          }
        }
        setErrorMessage(`Payment failed: ${reason}. You can retry below.`);
        toast.error(`Payment failed: ${reason}`);
        setIsProcessing(false);
      });

      rzp.open();
    } catch (err) {
      const msg =
        err?.response?.data?.error ||
        err?.message ||
        "Unable to initiate payment. Please try again.";
      setErrorMessage(msg);
      toast.error(msg);
      setIsProcessing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    );
  }

  return (
    <ContentWrapper>
      <div className="mx-auto max-w-2xl py-8 px-4">
        <button
          type="button"
          onClick={() => navigate("/supplier-profile")}
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Profile</span>
        </button>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
          {isAlreadyActive ? (
            <div className="text-center py-6 space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900">
                Account Activated
              </h1>
              <p className="text-sm text-slate-600">
                Your one-time onboarding fee of ₹4,999 has been verified. You
                can now add, publish, and manage your products.
              </p>
              <button
                type="button"
                onClick={() => navigate("/products")}
                className="inline-flex items-center justify-center rounded-xl bg-[var(--color-primary,#166534)] px-6 py-3 text-sm font-semibold text-white hover:opacity-95 cursor-pointer"
              >
                Go to Products
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <CreditCard className="h-5 w-5" />
                  </div>
                  <div>
                    <h1 className="text-xl md:text-2xl font-bold text-slate-900">
                      Complete Your Onboarding
                    </h1>
                    <p className="text-xs text-slate-500 mt-1">
                      One-time vendor onboarding fee
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                    Amount
                  </div>
                  <div className="text-2xl font-extrabold text-emerald-700">
                    ₹4,999
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                Your vendor profile has been successfully approved. To activate
                your account and start listing products on the platform, please
                complete the one-time onboarding fee payment of{" "}
                <strong className="text-slate-900">₹4,999</strong>.
              </p>

              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-3">
                <Info className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-sm text-amber-900">
                  <p className="font-semibold mb-0.5">Important Note</p>
                  <p className="text-amber-800">
                    Your account will become active once your payment has been
                    successfully verified. After activation, you will be able to
                    add and list your products.
                  </p>
                </div>
              </div>

              {errorMessage && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 flex items-start gap-3 text-sm text-red-700">
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="button"
                disabled={isProcessing || vendorStatus !== "unpaid"}
                onClick={handlePayNow}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary,#166534)] hover:opacity-95 disabled:opacity-60 px-6 py-3.5 text-base font-semibold text-white transition cursor-pointer shadow-sm"
              >
                <ShieldCheck className="h-5 w-5" />
                <span>{isProcessing ? "Processing..." : "Pay ₹4,999"}</span>
              </button>

              {vendorStatus && vendorStatus !== "unpaid" && (
                <p className="text-xs text-center text-red-600">
                  Payment is available once your profile is approved by the
                  administration team (current status: {statusData?.vendorStatus}
                  ).
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </ContentWrapper>
  );
}
