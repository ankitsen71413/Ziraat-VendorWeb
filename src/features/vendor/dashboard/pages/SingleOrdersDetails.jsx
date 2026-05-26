import {
  ArrowLeft,
  User,
  CalendarDays,
  Receipt,
  BadgeDollarSign,
  PackageCheck,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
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
   INFO ROW
───────────────────────────────────────────── */

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center justify-between gap-3 px-3 py-3.5 sm:px-4 border-b border-[var(--color-border)] last:border-0">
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
      <div className="hidden lg:block w-[340px] shrink-0 p-6 border-r border-[var(--color-border)] bg-white">
        {[42, 180, 120, 60].map((h, i) => (
          <div
            key={i}
            style={{ ...skeletonStyle, height: h, marginBottom: 20 }}
          />
        ))}
      </div>
      <div className="flex-1 p-4 sm:p-6">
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
   MOBILE DRAWER
───────────────────────────────────────────── */

function MobileDrawer({
  open,
  onClose,
  order,
  total,
  navigate,
  scrollToSection,
}) {
  return (
    <>
      <div
        onClick={onClose}
        className={`
          fixed inset-0 z-40 bg-[var(--color-black)]/30
          transition-opacity duration-300 lg:hidden
          ${
            open
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }
        `}
      />

      <div
        className={`
          fixed top-0 right-0 bottom-0 z-50
         bg-white flex flex-col
         
          lg:hidden
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="flex items-center justify-between  border-[var(--color-border)] px-4 py-3.5 shrink-0">
          <span className="text-[11px] font-bold uppercase tracking-[0.5px] text-[var(--color-muted-text)]">
            Order Details
          </span>

          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-[var(--color-border)]"
          >
            <X size={15} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <SingleOrderSidebar
            order={order}
            total={total}
            navigate={navigate}
            onNavClick={onClose}
            scrollToSection={scrollToSection}
          />
        </div>
      </div>
    </>
  );
}

/* ─────────────────────────────────────────────
   MAIN
───────────────────────────────────────────── */

export default function SingleOrderDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const orderId = Number(id);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { data: order, isLoading, isError } = useGetVendorOrderDetails(orderId);

  // ── Fetch order history in the page, pass down to component ──
  const { data: orderHistory = [] } = useGetOrderHistory(orderId);

  const methods = useForm({
    defaultValues: { status: order?.orderStatusString || "" },
  });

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

  const total =
    order.orderTotalString || `₹${order.orderTotal?.toFixed(2) || "0.00"}`;

const scrollToSection = (id) => {
  const section = document.getElementById(id);

  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
};

  return (
  <>
    <FormProvider {...methods}>
      {/* Hamburger */}
      <button
        onClick={() => setDrawerOpen(true)}
        className="
          fixed top-4 left-4 z-30
          flex h-10 w-10 items-center justify-center
          rounded-[13px] border border-[var(--color-border)]
          bg-white
        "
      >
        <Menu size={18} />
      </button>

      {/* Mobile Drawer */}
      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        order={order}
        total={total}
        navigate={navigate}
        scrollToSection={scrollToSection}
      />

      {/* Desktop Sidebar */}
      <div
        className="
          hidden lg:block
          fixed left-5 top-5 z-20
          w-[265px]
        "
      >
        <SingleOrderSidebar
          order={order}
          total={total}
          navigate={navigate}
          fadeUp={fadeUp}
          scrollToSection={scrollToSection}
        />
      </div>

      <ContentWrapper>
        <main
          className="
            min-w-0 flex flex-col
            gap-4 sm:gap-5 lg:gap-6
            overflow-x-hidden pb-8
            lg:ml-[285px]
          "
        >
          {/* ORDER DETAILS */}
          <div
            id="order-details"
            className="scroll-mt-28 overflow-hidden rounded-[24px] sm:rounded-[28px] bg-white mt-4 sm:mt-5 lg:mt-6"
            style={fadeUp(0)}
          >
            {/* Page header */}
            <div className="border-b border-[var(--color-border)] py-4  mt-6 ">
             <div className="flex items-start justify-between gap-3">
  {/* Left */}
  <div className="flex min-w-0 flex-1 items-center gap-3 lg:mt-6">
    <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-[20px] sm:rounded-[22px] bg-[var(--color-primary)]">
      <ShoppingBagOutlined
        style={{
          fontSize: 18,
          color: "var(--color-white)",
        }}
      />
    </div>

    <div className="min-w-0">
      <h1 className=" text-[15px] sm:text-[17px] lg:text-[20px] font-semibold leading-tight text-[var(--color-black)]">
        Order Details
      </h1>

      <p className="truncate text-[11px] sm:text-xs text-[var(--color-muted-text)]">
        Overview of order #{order.id}
      </p>
    </div>
  </div>

  {/* Status - now visible on all screens */}
  <div className="shrink-0">
    <div className="inline-flex items-center gap-2 rounded-[12px] sm:rounded-[14px] border border-[var(--color-border)] bg-[var(--color-black-hover)] px-2.5 sm:px-3 py-1.5 text-[10px] sm:text-xs font-semibold text-[var(--color-black)] whitespace-nowrap">
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" />
      {order.orderStatusString}
    </div>
  </div>
</div>

             
            </div>

            {/* Summary + Customer grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 sm:gap-4">
              {/* ORDER SUMMARY */}
           <div
  id="address-information"
  className="overflow-hidden rounded-[20px] sm:rounded-[24px] border border-[var(--color-border)] bg-white"
>
                <div className="border-b border-[var(--color-border)] bg-[var(--color-black-hover)] px-4 py-3.5 sm:px-5 sm:py-4">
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
                <div className="border-b border-[var(--color-border)] bg-[var(--color-black-hover)] px-4 py-3.5 sm:px-5 sm:py-4">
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
  className="w-full overflow-hidden -scroll-mt-24"
  style={fadeUp(0.15)}
>
            <OrderInfoSection order={order} />
          </div>

          {/* TOTALS + ACTION */}
         <div
  id="order-action"
  className="w-full overflow-hidden scroll-mt-24"
  style={fadeUp(0.2)}
>
            <OrderTotalAction
              order={order}
              orderHistory={orderHistory}
            />
          </div>
        </main>
      </ContentWrapper>
    </FormProvider>
  </>
);
}
