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
} from "lucide-react";
import { useState } from "react";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FormProvider, useForm } from "react-hook-form";
import OrderTotalAction from "../components/OrderTotalAction";
import OrderInfoSection from "../components/OrderInfoSection";
import ContentWrapper from "@/components/shared/ContentWrapper";
import { ShoppingBagOutlined } from "@mui/icons-material";

import {
  useGetVendorOrderDetails,
  useGetOrderHistory,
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

function MobileStickyHeader({ order, total, scrollToSection }) {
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

        {/* Download pill */}
        <button className="flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--color-primary)]/30 bg-[var(--color-primary)]/8 px-3 py-1.5 text-[11px] font-semibold text-[var(--color-primary)] transition-all duration-200">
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
   MAIN
───────────────────────────────────────────── */

export default function SingleOrderDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const orderId = Number(id);

  const { data: order, isLoading, isError } = useGetVendorOrderDetails(orderId);
  const { data: orderHistory = [] } = useGetOrderHistory(orderId);

  const methods = useForm({
    defaultValues: { status: "" },
  });

  useEffect(() => {
    if (order?.orderStatusString) {
      methods.reset({ status: order.orderStatusString });
    }
  }, [order?.orderStatusString]);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      // offset for mobile sticky header (~110px)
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

  return (
    <>
      <FormProvider {...methods}>
        {/* ── Mobile sticky header (replaces hamburger + drawer) ── */}
        <MobileStickyHeader
          order={order}
          total={total}
          scrollToSection={scrollToSection}
        />

        {/* ── Desktop fixed sidebar ── */}
        <div className="hidden lg:block fixed top-5 left-5 z-20 w-[240px]">
          <SingleOrderSidebar
            order={order}
            total={total}
            navigate={navigate}
            fadeUp={fadeUp}
            scrollToSection={scrollToSection}
          />
        </div>

        <ContentWrapper>
          {/* Extra top padding on mobile to clear the sticky header */}
          <main className="flex-1 min-w-0 max-w-full flex flex-col gap-4 sm:gap-5 lg:gap-6 pb-8 overflow-x-hidden lg:ml-[260px] pt-[110px] lg:pt-0">
            {/* ORDER DETAILS */}
            <div
              id="order-details"
              className="scroll-mt-28 overflow-hidden rounded-[24px] sm:rounded-[28px]"
              style={fadeUp(0)}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-center gap-3 lg:mt-6">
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

                {/* Status badge — hidden on mobile (shown in sticky header) */}
                <div className="shrink-0 hidden lg:block">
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
                  <div className="border-b border-[var(--color-border)] bg-[var(--color-black-hover)] py-3.5  sm:py-4">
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
                      icon={BadgeDollarSign}
                      label="Order Total"
                      value={total}
                    />
                  </div>
                </div>

                {/* CUSTOMER INFO */}
                <div className="overflow-hidden rounded-[20px] sm:rounded-[24px] border border-[var(--color-border)] bg-white">
                  <div className="border-b border-[var(--color-border)] bg-[var(--color-black-hover)] py-3.5  sm:py-4">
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
