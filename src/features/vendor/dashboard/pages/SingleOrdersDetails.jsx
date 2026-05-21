import {
  Download,
  ArrowLeft,
  User,
  CalendarDays,
  Receipt,
  BadgeDollarSign,
  PackageCheck,
  UserCircle,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { FormProvider, useForm } from "react-hook-form";
import OrderTotalAction from "../components/OrderTotalAction";
import OrderInfoSection from "../components/OrderInfoSection";
import ContentWrapper from "@/components/shared/ContentWrapper";
import { ShoppingBagOutlined } from "@mui/icons-material";
import { useGetVendorOrderDetails } from "@/features/vendor/dashboard/hooks/useAllVerdorOrders.hooks";

export default function SingleOrderDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const orderId = Number(id);

  const { data: order, isLoading, isError } = useGetVendorOrderDetails(orderId);

  const methods = useForm({
    defaultValues: {
      status: order?.orderStatusString || "",
    },
  });

  function formatDate(date) {
    if (!date) return "—";
    return new Date(date).toLocaleString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
    });
  }

  if (!orderId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-muted)] px-4">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-primary)]/10">
            <PackageCheck size={26} className="text-[var(--color-primary)]" />
          </div>
          <h2 className="text-xl font-bold text-[var(--color-black)]">
            Invalid Order
          </h2>
          <p className="mt-2 text-sm text-[var(--color-muted-text)]">
            No order ID provided.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="mt-5 inline-flex h-10 items-center justify-center rounded-xl bg-[var(--color-primary)] px-5 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-hover)]"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-[var(--color-muted-text)] text-sm">
          Loading order details...
        </p>
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-muted)] px-4">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-primary)]/10">
            <PackageCheck size={26} className="text-[var(--color-primary)]" />
          </div>
          <h2 className="text-xl font-bold text-[var(--color-black)]">
            No Order Found
          </h2>
          <p className="mt-2 text-sm text-[var(--color-muted-text)]">
            This order data is unavailable or failed to load.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="mt-5 inline-flex h-10 items-center justify-center rounded-xl bg-[var(--color-primary)] px-5 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-hover)]"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <ContentWrapper>
      <FormProvider {...methods}>
        <div className="min-h-screen">
          {/* HEADER */}
          <div className="mb-6 rounded-[32px] mt-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-primary)]/10">
                    <Receipt
                      size={22}
                      className="text-[var(--color-primary)]"
                    />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-[var(--color-black)] md:text-2xl">
                      Order Details
                    </h1>
                    <p className="text-sm text-[var(--color-muted-text)]">
                      Order ID:
                      <span className="ml-1 font-semibold text-[var(--color-primary)]">
                        #{order.id}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <button className="inline-flex h-10 items-center justify-center gap-2 rounded-2xl bg-[var(--color-primary)] px-5 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-hover)]">
                <Download size={16} />
                Download Invoice
              </button>
            </div>
          </div>

          {/* MAIN DETAILS CARD */}
          <div className="overflow-hidden">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 mt-6">
              {/* ORDER CARD */}
              <div className="overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-[var(--color-white)]">
                <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-black-hover)] px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary)]/10">
                      <ShoppingBagOutlined
                        size={18}
                        className="text-[var(--color-primary)]"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[var(--color-black)]">
                        Order #{order.id}
                      </h3>
                      <p className="text-xs text-[var(--color-muted-text)]">
                        Order summary
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[var(--color-primary)]/10 px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
                    {order.orderStatusString}
                  </span>
                </div>

                <div className="divide-y divide-[var(--color-border)]">
                  <InfoRow
                    icon={CalendarDays}
                    label="Order Date"
                    value={formatDate(order.createdOn)}
                  />
                  <InfoRow
                    icon={PackageCheck}
                    label="Order Status"
                    value={order.orderStatusString}
                  />
                  <InfoRow
                    icon={BadgeDollarSign}
                    label="Order Total"
                    value={
                      order.orderTotalString ||
                      `₹${order.orderTotal?.toFixed(2) || "0.00"}`
                    }
                  />
                </div>
              </div>

              {/* CUSTOMER CARD */}
              <div className="overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-[var(--color-white)]">
                <div className="flex items-center gap-3 border-b border-[var(--color-border)] bg-[var(--color-black-hover)] px-5 py-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary)]/10">
                    <UserCircle
                      size={18}
                      className="text-[var(--color-primary)]"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--color-black)]">
                      Customer Information
                    </h3>
                    <p className="text-xs text-[var(--color-muted-text)]">
                      Customer details
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-[var(--color-border)]">
                  <InfoRow
                    icon={User}
                    label="Customer Name"
                    value={order.customerName}
                  />
                  <InfoRow
                    icon={PackageCheck}
                    label="Order Status"
                    value={order.orderStatusString}
                  />
                  <InfoRow
                    icon={Receipt}
                    label="Order ID"
                    value={`#${order.id}`}
                  />
                </div>
              </div>
            </div>
          </div>

          <OrderInfoSection order={order} />
          <OrderTotalAction order={order} />
        </div>
      </FormProvider>
    </ContentWrapper>
  );
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-[var(--color-muted)]">
      <div className="flex items-center gap-3">
        {Icon && (
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-primary)]/10">
            <Icon size={16} className="text-[var(--color-primary)]" />
          </div>
        )}
        <span className="text-sm font-medium text-[var(--color-muted-text)]">
          {label}
        </span>
      </div>
      <div className="max-w-[55%] text-right text-sm text-[var(--color-black)]">
        {value}
      </div>
    </div>
  );
}
