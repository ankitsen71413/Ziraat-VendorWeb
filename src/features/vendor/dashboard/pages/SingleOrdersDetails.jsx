import {
  ArrowLeft,
  User,
  CalendarDays,
  Receipt,
  BadgeDollarSign,
  PackageCheck,
  Download,
  LayoutList,
  MapPin,
  Box,
  ChevronRight,
  CreditCard,
  CheckCircle2,
  Loader2,
  Wallet,
  AlertTriangle,
  RefreshCw,
  Info,
  Eye,
  Printer,
  X,
} from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { FormProvider, useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { useReactToPrint } from "react-to-print";
import OrderTotalAction from "../components/OrderTotalAction";
import OrderInfoSection from "../components/OrderInfoSection";
import ContentWrapper from "@/components/shared/ContentWrapper";
import ShoppingBagOutlined from "@mui/icons-material/ShoppingBagOutlined";

import {
  useGetVendorOrderDetails,
  useGetOrderHistory,
  useReleaseVendorPayment,
  useGetVendorRazorpayPaymentStatus,
} from "@/features/vendor/dashboard/hooks/useAllVerdorOrders.hooks";
import SingleOrderSidebar from "../components/SingleOrderSidebar";

/* ─────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────── */

const formatDate = (date) => {
  if (!date) return "—";
  return new Date(date).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

// Short date used specifically inside the invoice template — matches the
// formatting used on the customer-facing invoice page so both pages render
// an identical invoice.
const formatDateShort = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const formatPayment = (str) => {
  if (!str) return "—";
  return str.replace(/([A-Z])/g, " $1").trim();
};

// Statuses that mean the vendor has actually received the money.
// NOTE: `releasedOn` can be stamped by the backend as soon as a payout is
// *initiated*, even while it's still sitting in "Processing" — so we
// deliberately do NOT use `releasedOn` to decide whether payment is
// released. `status` is the only source of truth for that.
const RELEASED_STATUSES = ["Success", "Completed", "Released"];

// Must exactly match the queryKey used inside
// useGetVendorRazorpayPaymentStatus, otherwise setQueryData/invalidateQueries
// below will silently miss the cache entry the card is actually reading from.
const vendorPaymentStatusQueryKey = (orderId) => [
  "vendor-razorpay-payment-status",
  orderId,
];

/**
 * Derives the vendor-payment UI state from the payment record
 * returned by the backend, e.g:
 * {
 *   id, orderId, vendorId, financialPaymentId, bankDetailId,
 *   amount, currency, paymentMethod,
 *   status: "Pending" | "Processing" | "Success" | "Failed" | "Released" | ...,
 *   razorpayPayoutId, razorpayPayoutStatus,
 *   failureMessage, createdOn, latestUpdatedOn, releasedOn
 * }
 */
const getPaymentReleaseState = (payment) => {
  if (!payment) {
    return {
      isReleased: false,
      isProcessing: false,
      isFailed: false,
      isPending: false,
      failureMessage: null,
      releasedOn: null,
    };
  }

  const status = payment.status;

  const isReleased = RELEASED_STATUSES.includes(status);
  const isFailed = !isReleased && status === "Failed";
  const isProcessing = !isReleased && !isFailed && status === "Processing";
  const isPending = !isReleased && !isFailed && !isProcessing;

  return {
    isReleased,
    isProcessing,
    isFailed,
    isPending,
    failureMessage: payment.failureMessage || null,
    releasedOn: payment.releasedOn || null,
  };
};

/* ─────────────────────────────────────────────
   ANIMATIONS
───────────────────────────────────────────── */

if (typeof document !== "undefined" && !document.getElementById("order-ui")) {
  const style = document.createElement("style");
  style.id = "order-ui";
  style.textContent = `
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(14px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes shimmer {
      0%   { background-position: -500px 0; }
      100% { background-position:  500px 0; }
    }
  `;
  document.head.appendChild(style);
}

const fadeUp = (delay = 0) => ({
  animation: `fadeUp .45s cubic-bezier(.22,1,.36,1) ${delay}s both`,
});

const skeletonStyle = {
  borderRadius: 14,
  background: "linear-gradient(90deg,#f5f5f5 25%,#ececec 50%,#f5f5f5 75%)",
  backgroundSize: "400px 100%",
  animation: "shimmer 1.4s infinite",
};

/* ─────────────────────────────────────────────
   NAV ITEMS
───────────────────────────────────────────── */

const navButtons = [
  { label: "Details", id: "order-details", Icon: LayoutList },
  { label: "Address", id: "address-information", Icon: User },
  { label: "Products", id: "product-information", Icon: MapPin },
  { label: "Total & Action", id: "order-action", Icon: Box },
];

/* ─────────────────────────────────────────────
   MOBILE STICKY HEADER
───────────────────────────────────────────── */

function MobileStickyHeader({ order, total, scrollToSection, onOpenInvoice }) {
  const navigate = useNavigate();
  const [activeId, setActiveId] = useState(null);

  const handleNav = (id) => {
    setActiveId(id);
    scrollToSection(id);
  };

  return (
    <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white border-b border-[var(--color-border)] shadow-sm">
      {/* Top bar */}
      <div className="flex items-center gap-3 px-4 py-3">
        <button
          onClick={() => navigate(-1)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] border border-[var(--color-border)] bg-[var(--color-bg)]"
        >
          <ArrowLeft size={16} className="text-[var(--color-black)]" />
        </button>

        <div className="flex-1 min-w-0">
          <p className="text-[13px] font-bold text-[var(--color-black)] truncate leading-tight">
            Order #{order?.id}
          </p>
          <p className="text-[11px] text-[var(--color-muted-text)] truncate">
            {order?.vendorName || "—"} · {total}
          </p>
        </div>

        <div className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-black-hover)] px-2.5 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" />
          <span className="text-[10px] font-semibold text-[var(--color-black)] whitespace-nowrap">
            {order?.orderStatusString}
          </span>
        </div>
      </div>

      {/* Scrollable nav pills */}
      <div className="flex items-center gap-2 overflow-x-auto px-4 pb-3 no-scrollbar">
        {navButtons.map(({ label, id, Icon }) => {
          const isActive = activeId === id;
          return (
            <button
              key={id}
              onClick={() => handleNav(id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all duration-200 ${
                isActive
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                  : "border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-black)]"
              }`}
            >
              <Icon size={11} />
              {label}
            </button>
          );
        })}

        {/* Download pill — now actually opens the invoice modal */}
        <button
          type="button"
          onClick={onOpenInvoice}
          className="flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--color-primary)]/30 bg-[var(--color-primary)]/8 px-3 py-1.5 text-[11px] font-semibold text-[var(--color-primary)] transition-all duration-200"
        >
          <Download size={11} />
          Invoice
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   INFO ROW
───────────────────────────────────────────── */

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center justify-between gap-3 py-3.5 border-b border-[var(--color-border)] last:border-0">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary)]/8">
          <Icon size={13} className="text-[var(--color-muted-text)]" />
        </div>
        <span className="text-[12px] sm:text-[13px] font-semibold text-[var(--color-muted-text)] truncate">
          {label}
        </span>
      </div>
      <span className="text-[12px] sm:text-[13px] font-bold text-[var(--color-black)] text-right shrink-0 max-w-[55%] break-words">
        {value || "—"}
      </span>
    </div>
  );
}

/* ─────────────────────────────────────────────
   EMPTY STATE
───────────────────────────────────────────── */

function EmptyState({ title, desc, onBack }) {
  return (
    <div className="min-h-screen grid place-items-center px-5 py-10">
      <div className="text-center max-w-sm">
        <PackageCheck
          size={48}
          className="text-[var(--color-primary)] mx-auto mb-4"
        />
        <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[var(--color-black)] mb-2">
          {title}
        </h2>
        <p className="text-sm text-[var(--color-muted-text)] leading-relaxed mb-6">
          {desc}
        </p>
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-[14px] bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft size={15} /> Go Back
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   SKELETON
───────────────────────────────────────────── */

function SkeletonLoader() {
  return (
    <div className="flex min-h-screen">
      <div className="hidden lg:block w-[240px] shrink-0 p-6">
        {[42, 180, 120, 60].map((h, i) => (
          <div
            key={i}
            style={{ ...skeletonStyle, height: h, marginBottom: 20 }}
          />
        ))}
      </div>
      <div className="flex-1 p-4 sm:p-6 pt-32 lg:pt-6">
        {[180, 140, 180].map((h, i) => (
          <div
            key={i}
            style={{ ...skeletonStyle, height: h, marginBottom: 20 }}
          />
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   RELEASE PAYMENT CARD
───────────────────────────────────────────── */

function ReleasePaymentCard({
  order,
  onRelease,
  isReleasing,
  isReleased,
  isProcessing,
  isFailed,
  isPending,
  failureMessage,
  releasedOn,
}) {
  // Only relevant once the order is Complete and was paid via Razorpay
  const shouldShow =
    order?.orderStatusString === "Complete" &&
    order?.paymentMethod === "Razorpay";

  if (!shouldShow) return null;

  // Button is disabled whenever we're actively releasing, already
  // released, or the payout is currently being processed by Razorpay
  // (there's nothing to retry yet — it's still in-flight).
  const isButtonDisabled = isReleasing || isReleased || isProcessing;

  return (
    <div className="overflow-hidden rounded-[20px] sm:rounded-[24px] border border-[var(--color-border)] bg-white">
      <div className="border-b border-[var(--color-border)] bg-[var(--color-black-hover)] py-3.5 sm:py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-[var(--color-primary)]/10">
            <Wallet size={16} className="text-[var(--color-primary)]" />
          </div>
          <div className="min-w-0">
            <h3 className="text-[14px] sm:text-[15px] font-semibold text-[var(--color-black)] truncate">
              Vendor Payment
            </h3>
            <p className="text-[11px] text-[var(--color-muted-text)]">
              {isReleased
                ? "Payment has been released to the vendor"
                : isFailed
                  ? "The last payout attempt failed"
                  : isProcessing
                    ? "Payout has been initiated and is being processed"
                    : "Release the held payment for this completed order"}
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5 flex flex-col gap-3">
        {/* Special note: sets the right expectation up front so a
            "Processing" status right after release doesn't look broken. */}
        {!isReleased && (
          <div className="flex items-start gap-2 rounded-[12px] bg-[var(--color-primary)]/6 border border-[var(--color-primary)]/15 px-3 py-2.5">
            <Info
              size={13}
              className="text-[var(--color-primary)] shrink-0 mt-0.5"
            />
            <p className="text-[15px] font-bold leading-relaxed text-[var(--color-black)]/80">
              Once released, payment is usually credited to the vendor's bank
              account within 2 business days. The status below may show
              "Processing" for a while during this time — that's expected and
              doesn't need any action.
            </p>
          </div>
        )}

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[12px] sm:text-[13px] text-[var(--color-muted-text)]">
              Status:
            </span>
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] sm:text-[12px] font-bold tracking-wide ${
                isReleased
                  ? "bg-green-50 text-green-700 border-green-200"
                  : isFailed
                    ? "bg-red-50 text-red-600 border-red-200"
                    : isProcessing
                      ? "bg-amber-50 text-amber-700 border-amber-200"
                      : "bg-[var(--color-black-hover)] text-[var(--color-black)] border-[var(--color-border)]"
              }`}
            >
              {isReleased
                ? "Released"
                : isFailed
                  ? "Failed"
                  : isProcessing
                    ? "Processing"
                    : "Pending release"}
            </span>
          </div>

          <button
            type="button"
            onClick={onRelease}
            disabled={isButtonDisabled}
            className={`inline-flex items-center gap-2 rounded-[14px] px-4 py-2.5 text-[12px] sm:text-[13px] font-semibold transition-all duration-200 ${
              isReleased
                ? "bg-green-50 text-green-700 border border-green-200 cursor-default"
                : isReleasing
                  ? "bg-[var(--color-primary)]/60 text-white cursor-not-allowed"
                  : isProcessing
                    ? "bg-amber-50 text-amber-700 border border-amber-200 cursor-not-allowed"
                    : isFailed
                      ? "bg-red-600 text-white hover:opacity-90"
                      : "bg-[var(--color-primary)] text-white hover:opacity-90"
            }`}
          >
            {isReleased ? (
              <>
                <CheckCircle2 size={14} />
                Payment Released
              </>
            ) : isReleasing ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                Releasing Payment...
              </>
            ) : isProcessing ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                Processing...
              </>
            ) : isFailed ? (
              <>
                <RefreshCw size={14} />
                Retry Release Payment
              </>
            ) : (
              <>
                <BadgeDollarSign size={14} />
                Release Payment
              </>
            )}
          </button>
        </div>

        {isReleased && releasedOn && (
          <p className="text-[11px] text-[var(--color-muted-text)]">
            Released on {formatDate(releasedOn)}
          </p>
        )}

        {isFailed && failureMessage && (
          <div className="flex items-start gap-2 rounded-[12px] bg-red-50 border border-red-100 px-3 py-2.5">
            <AlertTriangle size={13} className="text-red-500 shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed text-red-700 break-words">
              {failureMessage}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   INVOICE TEMPLATE (used for modal preview, print, and PDF export)
   Same layout/logic as the customer-facing invoice page, so both
   surfaces produce an identical document.
───────────────────────────────────────────── */

const InvoiceTemplate = React.forwardRef(({ order }, ref) => {
  const addr = order.shippingAddress || {};
  const items = order.orderItems || [];

  return (
    <div
      ref={ref}
      style={{
        fontFamily: "'Poppins', sans-serif",
        background: "#fff",
        color: "#111",
        padding: "40px 48px",
        maxWidth: 800,
        margin: "0 auto",
        boxSizing: "border-box",
      }}
    >
      {/* Invoice Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 36,
          paddingBottom: 24,
          borderBottom: "2px solid #f0f0f0",
        }}
      >
        <div>
          <div
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: "#111",
              marginBottom: 4,
            }}
          >
            INVOICE
          </div>
          <div style={{ fontSize: 13, color: "#888" }}>#{order.id}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 13, color: "#888", marginBottom: 2 }}>
            Date Issued
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#111" }}>
            {formatDateShort(order.createdOn)}
          </div>
          <div
            style={{
              marginTop: 10,
              display: "inline-block",
              padding: "4px 14px",
              borderRadius: 99,
              background:
                order.orderStatusString === "Complete" ||
                order.orderStatusString === "Delivered"
                  ? "#e8f5e9"
                  : order.orderStatusString === "Cancelled"
                    ? "#fdecea"
                    : "#fff8e1",
              color:
                order.orderStatusString === "Complete" ||
                order.orderStatusString === "Delivered"
                  ? "#2d6b06"
                  : order.orderStatusString === "Cancelled"
                    ? "#d32f2f"
                    : "#e65100",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            {order.orderStatusString}
          </div>
        </div>
      </div>

      {/* Bill To + Payment Details */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 32,
          marginBottom: 36,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#aaa",
              marginBottom: 10,
            }}
          >
            Bill To
          </div>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>
            {addr.contactName}
          </div>
          <div style={{ fontSize: 13, color: "#555", lineHeight: 1.7 }}>
            {addr.addressLine1}
            <br />
            {addr.cityName && `${addr.cityName}, `}
            {addr.districtName}
            <br />
            {addr.stateOrProvinceName}
            {addr.zipCode && ` - ${addr.zipCode}`}
            <br />
            Phone: {addr.phone}
          </div>
        </div>

        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#aaa",
              marginBottom: 10,
            }}
          >
            Payment Details
          </div>
          <div style={{ fontSize: 13, color: "#555", lineHeight: 2 }}>
            <span style={{ color: "#888" }}>Method: </span>
            {formatPayment(order.paymentMethod)}
            <br />
            <span style={{ color: "#888" }}>Shipping: </span>
            {order.shippingMethod || "—"}
            <br />
            <span style={{ color: "#888" }}>Payment Fee: </span>₹
            {order.paymentFeeAmount?.toFixed(2) ?? "0.00"}
          </div>
        </div>
      </div>

      {/* Items Table */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginBottom: 28,
          fontSize: 13,
        }}
      >
        <thead>
          <tr style={{ background: "#f7f7f7" }}>
            {["Product", "Price", "Qty", "Discount", "Tax", "Total"].map(
              (h) => (
                <th
                  key={h}
                  style={{
                    padding: "10px 12px",
                    textAlign: h === "Product" ? "left" : "right",
                    fontWeight: 600,
                    fontSize: 12,
                    color: "#555",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  {h}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr
              key={item.id}
              style={{
                background: i % 2 === 0 ? "#fff" : "#fafafa",
                borderBottom: "1px solid #f0f0f0",
              }}
            >
              <td style={{ padding: "12px", fontWeight: 500, color: "#111" }}>
                {item.productName}
                {item.variationName && (
                  <div
                    style={{
                      fontSize: 11,
                      color: "#999",
                      fontWeight: 400,
                      marginTop: 2,
                    }}
                  >
                    {item.variationName}
                  </div>
                )}
              </td>
              <td
                style={{ padding: "12px", textAlign: "right", color: "#555" }}
              >
                ₹{item.productPrice?.toFixed(2) ?? "0.00"}
              </td>
              <td
                style={{ padding: "12px", textAlign: "right", color: "#555" }}
              >
                {item.quantity}
              </td>
              <td
                style={{
                  padding: "12px",
                  textAlign: "right",
                  color: "#e65100",
                }}
              >
                −₹{item.discountAmount?.toFixed(2) ?? "0.00"}
              </td>
              <td
                style={{ padding: "12px", textAlign: "right", color: "#555" }}
              >
                ₹{item.taxAmount?.toFixed(2) ?? "0.00"}
                {item.taxPercent > 0 && (
                  <span style={{ fontSize: 11, color: "#aaa" }}>
                    {" "}
                    ({item.taxPercent}%)
                  </span>
                )}
              </td>
              <td
                style={{
                  padding: "12px",
                  textAlign: "right",
                  fontWeight: 700,
                  color: "#2d6b06",
                }}
              >
                ₹{item.rowTotal?.toFixed(2) ?? "0.00"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <div style={{ width: 280 }}>
          {[
            { label: "Subtotal", value: order.subtotal },
            { label: "Discount", value: order.discountAmount, negative: true },
            { label: "Tax", value: order.taxAmount },
            { label: "Shipping", value: order.shippingAmount },
            { label: "Payment Fee", value: order.paymentFeeAmount },
          ].map(({ label, value, negative }) => (
            <div
              key={label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "6px 0",
                fontSize: 13,
                color: "#555",
                borderBottom: "1px solid #f0f0f0",
              }}
            >
              <span>{label}</span>
              <span style={negative ? { color: "#e65100" } : {}}>
                {negative ? "−" : ""}₹{value?.toFixed(2) ?? "0.00"}
              </span>
            </div>
          ))}

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "14px 0 0",
              fontSize: 18,
              fontWeight: 700,
              color: "#111",
            }}
          >
            <span>Order Total</span>
            <span style={{ color: "#2d6b06" }}>
              ₹{order.orderTotal?.toFixed(2) ?? "0.00"}
            </span>
          </div>
        </div>
      </div>

      {/* Note */}
      {order.orderNote && (
        <div
          style={{
            marginTop: 36,
            padding: "14px 16px",
            background: "#f7f7f7",
            borderRadius: 10,
            fontSize: 13,
            color: "#555",
          }}
        >
          <span style={{ fontWeight: 600, color: "#111" }}>Note: </span>
          {order.orderNote}
        </div>
      )}

      {/* Footer */}
      <div
        style={{
          marginTop: 48,
          paddingTop: 20,
          borderTop: "1px solid #f0f0f0",
          fontSize: 12,
          color: "#bbb",
          textAlign: "center",
        }}
      >
        Thank you for your order · Generated on{" "}
        {formatDateShort(new Date().toISOString())}
      </div>
    </div>
  );
});

InvoiceTemplate.displayName = "InvoiceTemplate";

/* ─────────────────────────────────────────────
   INVOICE MODAL (preview + print + download)
───────────────────────────────────────────── */

function InvoiceModal({ order, onClose, onPrint, onDownload, isPdfLoading }) {
  const previewRef = useRef();

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        background: "rgba(0,0,0,0.55)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "24px 16px",
        overflowY: "auto",
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 20,
          width: "100%",
          maxWidth: 860,
          boxShadow: "0 24px 60px rgba(0,0,0,0.2)",
          overflow: "hidden",
        }}
      >
        {/* Modal toolbar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 24px",
            borderBottom: "1px solid #f0f0f0",
            background: "#fafafa",
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          <span
            style={{
              fontWeight: 600,
              fontSize: 15,
              fontFamily: "'Poppins',sans-serif",
            }}
          >
            Invoice Preview
          </span>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button
              onClick={onPrint}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "8px 16px",
                borderRadius: 10,
                border: "1.5px solid #e0e0e0",
                background: "#fff",
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                fontFamily: "'Poppins',sans-serif",
              }}
            >
              <Printer size={15} /> Print
            </button>
            <button
              onClick={onDownload}
              disabled={isPdfLoading}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "8px 16px",
                borderRadius: 10,
                border: "none",
                background: "#2d6b06",
                color: "#fff",
                fontSize: 13,
                fontWeight: 500,
                cursor: isPdfLoading ? "not-allowed" : "pointer",
                opacity: isPdfLoading ? 0.7 : 1,
                fontFamily: "'Poppins',sans-serif",
              }}
            >
              <Download size={15} />
              {isPdfLoading ? "Generating…" : "Download PDF"}
            </button>
            <button
              onClick={onClose}
              style={{
                width: 34,
                height: 34,
                borderRadius: 8,
                border: "1.5px solid #e0e0e0",
                background: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Invoice content */}
        <div style={{ overflowY: "auto", maxHeight: "80vh", padding: "8px 0" }}>
          <InvoiceTemplate ref={previewRef} order={order} />
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   INVOICE CARD — deliberately has NO responsive
   visibility classes (no lg:hidden / hidden lg:block)
   so it renders identically on mobile, tablet, desktop.
───────────────────────────────────────────── */

function InvoiceCard({ onView, onPrint, onDownload, isPdfLoading }) {
  return (
    <div className="overflow-hidden rounded-[20px] sm:rounded-[24px] border border-[var(--color-border)] bg-white">
      <div className="border-b border-[var(--color-border)] bg-[var(--color-black-hover)] py-3.5 sm:py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-[var(--color-primary)]/10">
            <Receipt size={16} className="text-[var(--color-primary)]" />
          </div>
          <div className="min-w-0">
            <h3 className="text-[14px] sm:text-[15px] font-semibold text-[var(--color-black)] truncate">
              Invoice
            </h3>
            <p className="text-[11px] text-[var(--color-muted-text)]">
              View, print, or download this order's invoice
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5 flex flex-col sm:flex-row gap-2">
        <button
          type="button"
          onClick={onView}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-[14px] border border-[var(--color-border)] bg-white px-4 py-2.5 text-[12px] sm:text-[13px] font-semibold text-[var(--color-black)] transition-all duration-200 hover:bg-[var(--color-black-hover)]"
        >
          <Eye size={14} /> View Invoice
        </button>
        <button
          type="button"
          onClick={onPrint}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-[14px] border border-[var(--color-border)] bg-white px-4 py-2.5 text-[12px] sm:text-[13px] font-semibold text-[var(--color-black)] transition-all duration-200 hover:bg-[var(--color-black-hover)]"
        >
          <Printer size={14} /> Print Invoice
        </button>
        <button
          type="button"
          onClick={onDownload}
          disabled={isPdfLoading}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-[14px] bg-[var(--color-primary)] px-4 py-2.5 text-[12px] sm:text-[13px] font-semibold text-white transition-all duration-200 hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isPdfLoading ? (
            <>
              <Loader2 size={14} className="animate-spin" />
              Generating…
            </>
          ) : (
            <>
              <Download size={14} />
              Download Invoice
            </>
          )}
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN
───────────────────────────────────────────── */

export default function SingleOrderDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const orderId = Number(id);
  const queryClient = useQueryClient();

  const { data: order, isLoading, isError } = useGetVendorOrderDetails(orderId);
  const { data: orderHistory = [] } = useGetOrderHistory(orderId);

  const { mutate: releasePayment } = useReleaseVendorPayment();

  // Source of truth for the vendor payout status — fetched from
  // GET /api/paymentRazor/orders/{orderId}/vendor-payment-release/status.
  // This hook polls automatically (every 5s) while the payout is still
  // Pending/Processing, and useReleaseVendorPayment's onSuccess also
  // invalidates this query so it refetches immediately after a release.
  const { data: paymentRecord } = useGetVendorRazorpayPaymentStatus(orderId);

  const [isReleasing, setIsReleasing] = useState(false);

  // ── Invoice state ────────────────────────────────────────────────────
  const [showInvoice, setShowInvoice] = useState(false);
  const [isPdfLoading, setIsPdfLoading] = useState(false);
  // Hidden off-screen copy of the invoice, used as the source for both
  // browser print and PDF export so print/download always match the
  // modal preview exactly.
  const printRef = useRef();

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `Invoice-${order?.id ?? "order"}`,
  });

  const handleDownloadPdf = async () => {
    setIsPdfLoading(true);
    try {
      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);
      const element = printRef.current;
      const canvas = await html2canvas(element, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Invoice-${order?.id ?? "order"}.pdf`);
    } catch (err) {
      console.error("PDF generation failed:", err);
      toast.error("Failed to generate invoice PDF");
    } finally {
      setIsPdfLoading(false);
    }
  };

  const methods = useForm({
    defaultValues: { status: "" },
  });

  useEffect(() => {
    if (order?.orderStatusString) {
      methods.reset({ status: order.orderStatusString });
    }
  }, [order?.orderStatusString]);

  const {
    isReleased,
    isProcessing,
    isFailed,
    isPending,
    failureMessage,
    releasedOn,
  } = getPaymentReleaseState(paymentRecord);

  const handleReleasePayment = () => {
    if (!order || isReleasing || isReleased || isProcessing) return;

    setIsReleasing(true);
    releasePayment(
      { orderId: order.id, force: true },
      {
        onSuccess: (response) => {
          setIsReleasing(false);

          // The release-payment API returns the fresh payment record
          // directly (id, status, releasedOn, etc). Write it straight into
          // the vendor-razorpay-payment-status query cache so the card
          // reflects it immediately, instead of waiting on an invalidation
          // + refetch round trip (which is what was causing the button to
          // keep showing "Release Payment" / "Pending release" even after
          // a successful release).
          const freshPayment = response?.data ?? response;
          if (freshPayment?.status) {
            queryClient.setQueryData(
              vendorPaymentStatusQueryKey(orderId),
              freshPayment,
            );
          }

          // Also invalidate so a background refetch reconciles with the
          // server as a safety net in case the response shape ever differs.
          queryClient.invalidateQueries({
            queryKey: vendorPaymentStatusQueryKey(orderId),
          });

          toast.success("Vendor payment release initiated");
        },
        onError: (error) => {
          setIsReleasing(false);
          const message =
            error?.response?.data?.error ||
            error?.response?.data?.message ||
            "Failed to release vendor payment";
          toast.error(message);
        },
      },
    );
  };

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      const offset = window.innerWidth < 1024 ? 110 : 0;
      const top = section.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  if (!orderId)
    return (
      <EmptyState
        title="Invalid Order"
        desc="No valid order ID was provided."
        onBack={() => navigate(-1)}
      />
    );
  if (isLoading) return <SkeletonLoader />;
  if (isError || !order)
    return (
      <EmptyState
        title="Order Not Found"
        desc="We couldn't load this order."
        onBack={() => navigate(-1)}
      />
    );

  const total = `₹${order.orderTotal?.toFixed(2) || "0.00"}`;

  // Variation name to surface in the Order Summary card. Orders can
  // technically contain multiple items with different variations, so this
  // shows the first item's variation and, if there's more than one distinct
  // variation across items, appends a "+N more" hint instead of guessing.
  const variationNames = Array.from(
    new Set(
      (order.orderItems || [])
        .map((item) => item.variationName)
        .filter(Boolean),
    ),
  );
  const variationDisplay =
    variationNames.length === 0
      ? null
      : variationNames.length === 1
        ? variationNames[0]
        : `${variationNames[0]} +${variationNames.length - 1} more`;

  // Detects placeholder emails where the backend has stuffed a phone number
  // in as the local part (e.g. "7889456916@example.com") because the
  // customer never provided a real email.
  const isPhoneLikeEmail = (email) => {
    if (!email) return true;
    const localPart = email.split("@")[0];
    const digitsOnly = localPart.replace(/[\s\-()+.]/g, "");
    return /^\d{7,}$/.test(digitsOnly);
  };

  // ...later, inside your JSX:
  <InfoRow
    icon={User}
    label="Customer Email"
    value={
      isPhoneLikeEmail(order.customerEmail)
        ? "No email available"
        : order.customerEmail
    }
  />;

  return (
    <>
      <FormProvider {...methods}>
        <MobileStickyHeader
          order={order}
          total={total}
          scrollToSection={scrollToSection}
          onOpenInvoice={() => setShowInvoice(true)}
        />

        <div className="hidden lg:block fixed top-5 left-5 z-20 w-[240px]">
          <SingleOrderSidebar
            order={order}
            total={total}
            navigate={navigate}
            fadeUp={fadeUp}
            scrollToSection={scrollToSection}
          />
        </div>

        {/* Hidden off-screen invoice — the single source used for both
            print and PDF export, on every breakpoint */}
        <div style={{ position: "absolute", left: -9999, top: 0, width: 800 }}>
          <InvoiceTemplate ref={printRef} order={order} />
        </div>

        {/* Invoice preview modal — triggered from the mobile pill AND the
            InvoiceCard below, identical behavior either way */}
        {showInvoice && (
          <InvoiceModal
            order={order}
            onClose={() => setShowInvoice(false)}
            onPrint={handlePrint}
            onDownload={handleDownloadPdf}
            isPdfLoading={isPdfLoading}
          />
        )}

        <ContentWrapper>
          <main className="flex-1 min-w-0 max-w-full flex flex-col gap-4 sm:gap-5 lg:gap-6 pb-8 overflow-x-hidden lg:ml-[260px] pt-[110px] lg:pt-0">
            {/* ORDER DETAILS */}
            <div
              id="order-details"
              className="scroll-mt-28 overflow-hidden rounded-[24px] sm:rounded-[28px]"
              style={fadeUp(0)}
            >
              <div className="flex items-start justify-between gap-3 lg:mt-6">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-[20px] sm:rounded-[22px] bg-[var(--color-primary)]">
                    <ShoppingBagOutlined
                      style={{ fontSize: 18, color: "var(--color-white)" }}
                    />
                  </div>
                  <div className="min-w-0">
                    <h1 className="text-[15px] sm:text-[17px] lg:text-[20px] font-semibold leading-tight text-[var(--color-black)]">
                      Order Details
                    </h1>
                    <p className="truncate text-[11px] sm:text-xs text-[var(--color-muted-text)]">
                      Overview of order #{order.id}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 hidden lg:flex items-start pt-1">
                  <div className="inline-flex items-center gap-2 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-black-hover)] px-3 py-1.5 text-xs font-semibold text-[var(--color-black)] whitespace-nowrap">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" />
                    {order.orderStatusString}
                  </div>
                </div>
              </div>

              {/* Summary + Customer grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
                {/* ORDER SUMMARY */}
                <div
                  id="address-information"
                  className="overflow-hidden rounded-[20px] sm:rounded-[24px] border border-[var(--color-border)] bg-white"
                >
                  <div className="border-b border-[var(--color-border)] bg-[var(--color-black-hover)] py-3.5 sm:py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-[var(--color-primary)]/10">
                        <Receipt
                          size={16}
                          className="text-[var(--color-primary)]"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-[14px] sm:text-[15px] font-semibold text-[var(--color-black)] truncate">
                          Order Summary
                        </h3>
                        <p className="text-[11px] text-[var(--color-muted-text)]">
                          Complete order overview
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="p-1.5 sm:p-2">
                    <InfoRow
                      icon={CalendarDays}
                      label="Placed On"
                      value={formatDate(order.createdOn)}
                    />
                    <InfoRow
                      icon={PackageCheck}
                      label="Status"
                      value={order.orderStatusString}
                    />
                    <InfoRow
                      icon={CreditCard}
                      label="Payment Method"
                      value={order.paymentMethod}
                    />
                    <InfoRow
                      icon={Box}
                      label="Variation"
                      value={variationDisplay}
                    />
                    <InfoRow
                      icon={BadgeDollarSign}
                      label="Order Total"
                      value={total}
                    />
                  </div>
                </div>

                {/* CUSTOMER INFO */}
                <div className="overflow-hidden rounded-[20px] sm:rounded-[24px] border border-[var(--color-border)] bg-white">
                  <div className="border-b border-[var(--color-border)] bg-[var(--color-black-hover)] py-3.5 sm:py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-[var(--color-primary)]/10">
                        <User
                          size={16}
                          className="text-[var(--color-primary)]"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-[14px] sm:text-[15px] font-semibold text-[var(--color-black)] truncate">
                          Customer Information
                        </h3>
                        <p className="text-[11px] text-[var(--color-muted-text)]">
                          Buyer details
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="p-1.5 sm:p-2">
                    <InfoRow
                      icon={User}
                      label="Customer Name"
                      value={order.customerName}
                    />

                    <InfoRow
                      icon={User}
                      label="Customer Email"
                      value={
                        isPhoneLikeEmail(order.customerEmail)
                          ? "No email available"
                          : order.customerEmail
                      }
                    />
                    <InfoRow
                      icon={Receipt}
                      label="Order ID"
                      value={`#${order.id}`}
                    />
                    <InfoRow
                      icon={PackageCheck}
                      label="Current Status"
                      value={order.orderStatusString}
                    />
                  </div>
                </div>

                {/* INVOICE — visible identically on every screen size */}
                <div className="lg:col-span-2">
                  <InvoiceCard
                    onView={() => setShowInvoice(true)}
                    onPrint={handlePrint}
                    onDownload={handleDownloadPdf}
                    isPdfLoading={isPdfLoading}
                  />
                </div>

                {/* RELEASE PAYMENT — only rendered when Complete + Razorpay */}
                <div className="lg:col-span-2">
                  <ReleasePaymentCard
                    order={order}
                    onRelease={handleReleasePayment}
                    isReleasing={isReleasing}
                    isReleased={isReleased}
                    isProcessing={isProcessing}
                    isFailed={isFailed}
                    isPending={isPending}
                    failureMessage={failureMessage}
                    releasedOn={releasedOn}
                  />
                </div>
              </div>
            </div>

            {/* ORDER ITEMS */}
            <div
              id="product-information"
              className="w-full min-w-0 overflow-hidden scroll-mt-24"
            >
              <OrderInfoSection order={order} />
            </div>

            {/* TOTALS + ACTION */}
            <div
              id="order-action"
              className="w-full min-w-0 overflow-hidden scroll-mt-24"
            >
              <OrderTotalAction order={order} orderHistory={orderHistory} />
            </div>
          </main>
        </ContentWrapper>
      </FormProvider>
    </>
  );
}
