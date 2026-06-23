import ContentWrapper from "@/components/shared/ContentWrapper";
import { ArrowLeft } from "lucide-react";
import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useGetVendorOrderDetails } from "../../dashboard/hooks/useAllVerdorOrders.hooks";

const formatDate = (iso) => {
  if (!iso) return "—";
  const d = new Date(iso);
  return (
    d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }) +
    ` · ${d.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    })}`
  );
};

const formatPayment = (str) => {
  if (!str) return "—";
  return str.replace(/([A-Z])/g, " $1").trim();
};

const statusColor = (s) => {
  const map = {
    Complete: {
      bg: "bg-[var(--color-primary-light)]",
      text: "text-[var(--color-primary)]",
      dot: "bg-[var(--color-primary)]",
    },
    New: {
      bg: "bg-[var(--color-muted)]",
      text: "text-[var(--color-black)]",
      dot: "bg-[var(--color-black)]",
    },
    Pending: {
      bg: "bg-[var(--color-secondary-light)]",
      text: "text-[var(--color-secondary)]",
      dot: "bg-[var(--color-secondary)]",
    },
    Processing: {
      bg: "bg-[var(--color-muted)]",
      text: "text-[var(--color-black)]",
      dot: "bg-[var(--color-primary)]",
    },
    Cancelled: {
      bg: "bg-[var(--color-muted)]",
      text: "text-[var(--color-error)]",
      dot: "bg-[var(--color-error)]",
    },
    Shipped: {
      bg: "bg-[var(--color-primary-light)]",
      text: "text-[var(--color-primary)]",
      dot: "bg-[var(--color-primary)]",
    },
    Delivered: {
      bg: "bg-[var(--color-primary-light)]",
      text: "text-[var(--color-primary)]",
      dot: "bg-[var(--color-primary)]",
    },
  };
  return (
    map[s] || {
      bg: "bg-[var(--color-muted)]",
      text: "text-[var(--color-black)]",
      dot: "bg-[var(--color-border)]",
    }
  );
};

// ── Skeleton loader ────────────────────────────────────────────────────────────
const Skeleton = ({ className = "" }) => (
  <div
    className={`animate-pulse bg-[var(--color-muted)] rounded-lg ${className}`}
  />
);

const OrderDetailsSkeleton = () => (
  <div className="space-y-5">
    <div className="flex items-center gap-4 mb-6">
      <Skeleton className="w-11 h-11 rounded-xl" />
      <div className="space-y-2">
        <Skeleton className="w-40 h-5" />
        <Skeleton className="w-52 h-3" />
      </div>
      <Skeleton className="ml-auto w-24 h-8 rounded-full" />
    </div>
    <div className="grid grid-cols-1 xl:grid-cols-[1.4fr_0.7fr] gap-6">
      <div className="space-y-5">
        <Skeleton className="w-full h-64 rounded-2xl" />
        <div className="grid md:grid-cols-2 gap-5">
          <Skeleton className="h-40 rounded-2xl" />
          <Skeleton className="h-40 rounded-2xl" />
        </div>
      </div>
      <Skeleton className="h-80 rounded-2xl" />
    </div>
  </div>
);

// ── Main component ─────────────────────────────────────────────────────────────
const CustomerOrderDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { data, isLoading, isError } = useGetVendorOrderDetails(id);

  // ── Loading state ────────────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <ContentWrapper>
        <div
          className="min-h-screen pb-10 px-3 sm:px-4 md:px-5 lg:px-6 py-4"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          <OrderDetailsSkeleton />
        </div>
      </ContentWrapper>
    );
  }

  // ── Error / not found state ──────────────────────────────────────────────────
  if (isError || !data) {
    return (
      <ContentWrapper>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-[var(--color-muted-text)] mb-4">
              Failed to load order details.
            </p>
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white"
            >
              <ArrowLeft size={15} /> Go Back
            </button>
          </div>
        </div>
      </ContentWrapper>
    );
  }

  // ── Destructure API response ─────────────────────────────────────────────────
  const order = data;
  const sc = statusColor(order.orderStatusString);
  const addr = order.shippingAddress;

  return (
    <ContentWrapper>
      <div
        className="min-h-screen pb-10 px-3 sm:px-4 md:px-5 lg:px-6 py-4"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        {/* HEADER */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="w-11 h-11 rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] flex items-center justify-center hover:bg-[var(--color-muted)] transition"
          >
            <ArrowLeft size={20} strokeWidth={2.2} />
          </button>

          <div>
            <h1 className="text-[22px] font-semibold text-[var(--color-black)]">
              Order #{order.id}
            </h1>
            <p className="text-[12px] text-[var(--color-muted-text)] mt-1">
              {formatDate(order.createdOn)}
            </p>
          </div>

          <div className="ml-auto">
            <span
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[12px] font-medium ${sc.bg} ${sc.text}`}
            >
              <span className={`w-2 h-2 rounded-full ${sc.dot}`} />
              {order.orderStatusString}
            </span>
          </div>
        </div>

        {/* MAIN LAYOUT */}
        <div className="grid grid-cols-1 xl:grid-cols-[1.4fr_0.7fr] gap-6 items-start">
          {/* LEFT SIDE */}
          <div className="space-y-5">
            {/* ORDER ITEMS */}
            <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-[var(--color-border)]">
                <h2 className="text-[18px] font-semibold text-[var(--color-black)]">
                  Order Items
                </h2>
              </div>

              {order.orderItems.map((item) => (
                <div
                  key={item.id}
                  className="p-5 border-b border-[var(--color-border)] last:border-b-0"
                >
                  <div className="flex flex-col md:flex-row gap-5">
                    {/* IMAGE */}
                    <div className="w-full md:w-[170px] flex-shrink-0">
                      <div className="border border-[var(--color-border)] rounded-xl overflow-hidden bg-[var(--color-muted)]">
                        {item.productImage ? (
                          <img
                            src={item.productImage}
                            alt={item.productName}
                            className="w-full h-[170px] object-cover"
                          />
                        ) : (
                          <div className="w-full h-[170px] flex items-center justify-center text-[var(--color-muted-text)] text-[12px]">
                            No image
                          </div>
                        )}
                      </div>
                    </div>

                    {/* DETAILS */}
                    <div className="flex-1">
                      <h2 className="text-[18px] font-semibold text-[var(--color-black)] leading-snug">
                        {item.productName}
                      </h2>

                      <div className="mt-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[13px] text-[var(--color-muted-text)]">
                            Price
                          </span>
                          <span className="text-[14px] font-medium text-[var(--color-black)]">
                            ₹{item.productPrice?.toFixed(2) ?? "0.00"}
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-[13px] text-[var(--color-muted-text)]">
                            Quantity
                          </span>
                          <span className="text-[14px] font-medium text-[var(--color-black)]">
                            {item.quantity}
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-[13px] text-[var(--color-muted-text)]">
                            Discount
                          </span>
                          <span className="text-[14px] font-medium text-[var(--color-secondary)]">
                            −₹{item.discountAmount?.toFixed(2) ?? "0.00"}
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-[13px] text-[var(--color-muted-text)]">
                            Tax
                            {item.taxPercent > 0
                              ? ` (${item.taxPercent}%)`
                              : ""}
                          </span>
                          <span className="text-[14px] font-medium text-[var(--color-black)]">
                            ₹{item.taxAmount?.toFixed(2) ?? "0.00"}
                          </span>
                        </div>

                        <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-3">
                          <span className="text-[13px] font-semibold text-[var(--color-black)]">
                            Row Total
                          </span>
                          <span className="text-[14px] font-bold text-[var(--color-primary)]">
                            ₹{item.rowTotal?.toFixed(2) ?? "0.00"}
                          </span>
                        </div>
                      </div>

                      {/* STATUS */}
                      <div className="mt-5 flex items-center gap-2">
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${sc.dot}`}
                        />
                        <span className="text-[13px] font-medium text-[var(--color-black)]">
                          {order.orderStatusString}
                        </span>
                      </div>

                      <p className="text-[12px] text-[var(--color-muted-text)] mt-1">
                        Ordered on {formatDate(order.createdOn)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* SHIPPING + PAYMENT */}
            <div className="grid md:grid-cols-2 gap-5">
              {/* SHIPPING */}
              <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-2xl p-5">
                <h2 className="text-[16px] font-semibold text-[var(--color-black)] mb-4">
                  Shipping Address
                </h2>
                <div className="space-y-2">
                  <p className="text-[14px] font-semibold text-[var(--color-black)]">
                    {addr.contactName}
                  </p>
                  <p className="text-[13px] text-[var(--color-muted-text)] leading-6">
                    {addr.addressLine1}
                    <br />
                    {addr.cityName && `${addr.cityName}, `}
                    {addr.districtName}
                    <br />
                    {addr.stateOrProvinceName}
                    {addr.zipCode && ` - ${addr.zipCode}`}
                  </p>
                  <p className="text-[13px] text-[var(--color-black)]">
                    Phone: {addr.phone}
                  </p>
                </div>
              </div>

              {/* PAYMENT */}
              <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-2xl p-5">
                <h2 className="text-[16px] font-semibold text-[var(--color-black)] mb-4">
                  Payment Information
                </h2>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-[var(--color-muted-text)]">
                      Payment Method
                    </span>
                    <span className="text-[13px] font-medium text-[var(--color-black)]">
                      {formatPayment(order.paymentMethod)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-[var(--color-muted-text)]">
                      Shipping
                    </span>
                    <span className="text-[13px] font-medium text-[var(--color-black)]">
                      {order.shippingMethod || "—"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-[var(--color-muted-text)]">
                      Payment Fee
                    </span>
                    <span className="text-[13px] font-medium text-[var(--color-black)]">
                      ₹{order.paymentFeeAmount?.toFixed(2) ?? "0.00"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* ORDER NOTE (if present) */}
            {order.orderNote && (
              <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-2xl p-5">
                <h2 className="text-[16px] font-semibold text-[var(--color-black)] mb-2">
                  Order Note
                </h2>
                <p className="text-[13px] text-[var(--color-muted-text)] leading-relaxed">
                  {order.orderNote}
                </p>
              </div>
            )}
          </div>

          {/* RIGHT SIDE — Order Summary */}
          <div className="sticky top-5">
            <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-2xl p-6">
              <h2 className="text-[18px] font-semibold text-[var(--color-black)] mb-5">
                Order Summary
              </h2>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[var(--color-muted-text)]">
                    Items Subtotal
                  </span>
                  <span className="text-[14px] font-medium text-[var(--color-black)]">
                    ₹{order.subtotal?.toFixed(2) ?? "0.00"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[var(--color-muted-text)]">
                    Discount
                  </span>
                  <span className="text-[14px] font-medium text-[var(--color-secondary)]">
                    −₹{order.discountAmount?.toFixed(2) ?? "0.00"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[var(--color-muted-text)]">
                    Tax
                  </span>
                  <span className="text-[14px] font-medium text-[var(--color-black)]">
                    ₹{order.taxAmount?.toFixed(2) ?? "0.00"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[var(--color-muted-text)]">
                    Shipping
                  </span>
                  <span className="text-[14px] font-medium text-[var(--color-black)]">
                    ₹{order.shippingAmount?.toFixed(2) ?? "0.00"}
                  </span>
                </div>

                <div className="border-t border-[var(--color-border)] pt-4 flex items-center justify-between">
                  <span className="text-[18px] font-semibold text-[var(--color-black)]">
                    Order Total
                  </span>
                  <span className="text-[22px] font-bold text-[var(--color-primary)]">
                    ₹{order.orderTotal?.toFixed(2) ?? "0.00"}
                  </span>
                </div>
              </div>

              <button className="w-full mt-6 h-11 rounded-xl bg-[var(--color-primary)] text-[var(--color-white)] text-[14px] font-medium hover:bg-[var(--color-primary-hover)] transition">
                Download Invoice
              </button>
            </div>
          </div>
        </div>
      </div>
    </ContentWrapper>
  );
};

export default CustomerOrderDetails;
