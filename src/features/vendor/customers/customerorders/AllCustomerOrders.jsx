import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Eye, ShoppingBag } from "lucide-react";
import { useGetCustomerOrders } from "../hooks/usecustomerhooks";
import ContentWrapper from "@/components/shared/ContentWrapper";

const statusConfig = {
  New: {
    bg: "bg-[var(--color-muted)]",
    text: "text-[var(--color-black)]",
    dot: "bg-[var(--color-black)]",
  },
  Delivered: {
    bg: "bg-[var(--color-muted)]",
    text: "text-[var(--color-primary)]",
    dot: "bg-[var(--color-primary)]",
  },
  Shipped: {
    bg: "bg-[var(--color-muted)]",
    text: "text-[var(--color-secondary)]",
    dot: "bg-[var(--color-secondary)]",
  },
  Processing: {
    bg: "bg-[var(--color-muted)]",
    text: "text-[var(--color-black)]",
    dot: "bg-[var(--color-black)]",
  },
  Pending: {
    bg: "bg-[var(--color-muted)]",
    text: "text-[var(--color-muted-text)]",
    dot: "bg-[var(--color-muted-text)]",
  },
  Cancelled: {
    bg: "bg-[var(--color-muted)]",
    text: "text-[var(--color-error)]",
    dot: "bg-[var(--color-error)]",
  },
};

const StatusBadge = ({ status }) => {
  const cfg = statusConfig[status] || statusConfig.New;

  return (
    <span
      className={`inline-flex items-center gap-1.5 py-1 rounded-full text-[10.5px] font-bold ${cfg.bg} ${cfg.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {status}
    </span>
  );
};

const formatDate = (dateStr) => {
  if (!dateStr) return "—";

  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatPaymentMethod = (str) => {
  if (!str) return "—";
  return str.replace(/([A-Z])/g, " $1").trim();
};

const AllCustomerOrders = () => {
  const navigate = useNavigate();
  const { customerId } = useParams();

  const { data: customerOrdersData, isLoading } =
    useGetCustomerOrders(customerId);

  const orders = customerOrdersData?.orders || [];

  return (
    <ContentWrapper>
      <div
        id="customer-history-table"
        className="bg-[var(--color-white)] rounded-2xl shadow-sm overflow-hidden mt-4"
      >
        {/* Header */}
        <div className="py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-[14px] text-[var(--color-primary)]">
              <ShoppingBag size={23} strokeWidth={2.2} />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[20px] font-bold text-[var(--color-black)]">
                  All Customer Orders
                </h2>

                <span className="text-[11px] font-semibold text-[var(--color-primary)]">
                  Active
                </span>
              </div>

              <p className="text-[12px] text-[var(--color-muted-text)]">
                View and manage all customer credit order records
              </p>
            </div>
          </div>
        </div>

        {/* Top Bar */}
        <div className="flex items-center justify-between py-3.5 border-b border-[var(--color-border)]">
          <p className="text-[13px] font-semibold text-[var(--color-black)]">
            Total Orders:{" "}
            <span className="text-[var(--color-primary)]">{orders.length}</span>
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full" style={{ minWidth: 680 }}>
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-[var(--color-gray)]">
                {[
                  "Order ID",
                  "Item",
                  "Date",
                  "Amount",
                  "Payment Method",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="text-left px-4 py-3 text-[10.5px] font-bold uppercase tracking-wider"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {isLoading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-16 text-center text-sm text-[var(--color-muted-text)]"
                  >
                    Loading orders...
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-16 text-center text-sm text-[var(--color-muted-text)]"
                  >
                    No orders found.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr
                    key={order.orderId}
                    className="border-b border-[var(--color-border)] hover:bg-[var(--color-muted)] transition-colors"
                  >
                    <td className="px-4 py-3">
                      <span className="text-[12.5px] font-bold text-[var(--color-primary)]">
                        #{order.orderId}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <div className="text-[13px] font-medium text-[var(--color-black)]">
                        {order.itemName}
                      </div>
                      <div className="text-[11px] text-[var(--color-muted-text)]">
                        Qty: {order.itemQuantity}
                      </div>
                    </td>

                    <td className="px-4 py-3 text-[13px] text-[var(--color-muted-text)]">
                      {formatDate(order.orderedDate)}
                    </td>

                    <td className="px-4 py-3 text-[13px] font-bold text-[var(--color-black)]">
                      ₹{Number(order.orderAmount).toLocaleString("en-IN")}
                    </td>

                    <td className="px-4 py-3 text-[13px] text-[var(--color-black)]">
                      {formatPaymentMethod(order.paymentMethod)}
                    </td>

                    <td className="px-4 py-3">
                      <StatusBadge status={order.orderStatus} />
                    </td>

                    <td className="px-4 py-3">
                      <button
                        onClick={() =>
                          navigate(`/customer-order-details/${order.orderId}`)
                        }
                        className="w-[36px] h-[36px] rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] flex items-center justify-center text-[var(--color-muted-text)] hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)] hover:text-[var(--color-white)] transition-all shadow-sm"
                      >
                        <Eye size={15} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-[var(--color-border)]">
          <span className="text-[11.5px] text-[var(--color-muted-text)]">
            Showing 1–{orders.length} of {orders.length} orders
          </span>
        </div>
      </div>
    </ContentWrapper>
  );
};

export default AllCustomerOrders;
