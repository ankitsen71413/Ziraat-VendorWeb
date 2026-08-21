import ContentWrapper from "@/components/shared/ContentWrapper";
import { ArrowLeft, Download, Eye, Printer, X } from "lucide-react";
import React, { useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import { useNavigate, useParams } from "react-router-dom";
import { useGetVendorOrderDetails } from "../../dashboard/hooks/useAllVerdorOrders.hooks";

// ── Helpers ───────────────────────────────────────────────────────────────────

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

// Extracts just the variation value ("10KG", "5KG", etc.) from an order
// item's `variationName`, which the API returns as the full
// "ProductName - Value" string (e.g. "ALANTO ® - 10KG"). This strips the
// leading product name and separator so only the variation value is shown,
// without the product name.
const getVariationLabel = (item) => {
  const variationName = item?.variationName;
  if (!variationName) return null;

  const productName = item?.productName;
  if (productName && variationName.startsWith(productName)) {
    const rest = variationName
      .slice(productName.length)
      .replace(/^[\s\-–—:|]+/, "")
      .trim();
    return rest || null;
  }

  return variationName;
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

// ── Skeleton ──────────────────────────────────────────────────────────────────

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

// ── Invoice Template (used for both View modal and Print/Download) ─────────────

const InvoiceTemplate = React.forwardRef(({ order }, ref) => {
  const addr = order.shippingAddress;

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

      {/* Bill To + Ship To */}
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
          <tr
            style={{
              background: "#f7f7f7",
              borderRadius: 8,
            }}
          >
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
          {order.orderItems.map((item, i) => {
            const variationLabel = getVariationLabel(item);
            return (
              <tr
                key={item.id}
                style={{
                  background: i % 2 === 0 ? "#fff" : "#fafafa",
                  borderBottom: "1px solid #f0f0f0",
                }}
              >
                <td style={{ padding: "12px", fontWeight: 500, color: "#111" }}>
                  {item.productName}
                  {variationLabel && (
                    <div
                      style={{
                        fontSize: 11,
                        color: "#888",
                        fontWeight: 400,
                        marginTop: 2,
                      }}
                    >
                      {variationLabel}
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
            );
          })}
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

// ── View Invoice Modal ────────────────────────────────────────────────────────

const InvoiceModal = ({
  order,
  onClose,
  onPrint,
  onDownload,
  isPdfLoading,
}) => {
  const printRef = useRef();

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
          <InvoiceTemplate ref={printRef} order={order} />
        </div>
      </div>
    </div>
  );
};

// ── Main component ────────────────────────────────────────────────────────────

const CustomerOrderDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { data, isLoading, isError } = useGetVendorOrderDetails(id);

  const [showInvoice, setShowInvoice] = useState(false);
  const [isPdfLoading, setIsPdfLoading] = useState(false);

  // ref for the hidden invoice used for printing (outside modal)
  const printRef = useRef();

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `Invoice-${data?.id ?? "order"}`,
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
      pdf.save(`Invoice-${data?.id ?? "order"}.pdf`);
    } catch (err) {
      console.error("PDF generation failed:", err);
    } finally {
      setIsPdfLoading(false);
    }
  };

  // ── Loading ────────────────────────────────────────────────────────────────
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

  // ── Error ──────────────────────────────────────────────────────────────────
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

  const order = data;
  const sc = statusColor(order.orderStatusString);
  const addr = order.shippingAddress;

  return (
    <ContentWrapper>
      {/* Hidden invoice for print/download — rendered off-screen */}
      <div style={{ position: "absolute", left: -9999, top: 0, width: 800 }}>
        <InvoiceTemplate ref={printRef} order={order} />
      </div>

      {/* Invoice modal */}
      {showInvoice && (
        <InvoiceModal
          order={order}
          onClose={() => setShowInvoice(false)}
          onPrint={handlePrint}
          onDownload={handleDownloadPdf}
          isPdfLoading={isPdfLoading}
        />
      )}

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
          {/* LEFT */}
          <div className="space-y-5">
            {/* ORDER ITEMS */}
            <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-[var(--color-border)]">
                <h2 className="text-[18px] font-semibold text-[var(--color-black)]">
                  Order Items
                </h2>
              </div>

              {order.orderItems.map((item) => {
                const variationLabel = getVariationLabel(item);
                return (
                  <div
                    key={item.id}
                    className="p-5 border-b border-[var(--color-border)] last:border-b-0"
                  >
                    <div className="flex flex-col md:flex-row gap-5">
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

                      <div className="flex-1">
                        <h2 className="text-[18px] font-semibold text-[var(--color-black)] leading-snug">
                          {item.productName}
                        </h2>
                        {variationLabel && (
                          <p className="text-[13px] text-[var(--color-muted-text)] mt-1">
                            {variationLabel}
                          </p>
                        )}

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
                );
              })}
            </div>

            {/* SHIPPING + PAYMENT */}
            <div className="grid md:grid-cols-2 gap-5">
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

          {/* RIGHT — Order Summary */}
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

              {/* Three invoice action buttons */}
              <div className="flex flex-col gap-2 mt-6">
                <button
                  onClick={() => setShowInvoice(true)}
                  className="w-full h-11 rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-black)] text-[14px] font-medium hover:bg-[var(--color-muted)] transition flex items-center justify-center gap-2"
                >
                  <Eye size={16} /> View Invoice
                </button>
                <button
                  onClick={handlePrint}
                  className="w-full h-11 rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] text-[var(--color-black)] text-[14px] font-medium hover:bg-[var(--color-muted)] transition flex items-center justify-center gap-2"
                >
                  <Printer size={16} /> Print Invoice
                </button>
                <button
                  onClick={handleDownloadPdf}
                  disabled={isPdfLoading}
                  className="w-full h-11 rounded-xl bg-[var(--color-primary)] text-[var(--color-white)] text-[14px] font-medium hover:bg-[var(--color-primary-hover)] transition flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <Download size={16} />
                  {isPdfLoading ? "Generating PDF…" : "Download Invoice"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentWrapper>
  );
};

export default CustomerOrderDetails;
