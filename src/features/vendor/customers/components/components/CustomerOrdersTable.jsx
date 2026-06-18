import React from "react";
import { useNavigate } from "react-router-dom";
import { Eye, ShoppingBag } from "lucide-react";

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
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold ${cfg.bg} ${cfg.text}`}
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

const CustomerOrdersTable = ({
  orders = [],
  isLoading = false,
  customerId,
}) => {
  const navigate = useNavigate();

  return (
    <div
      id="customer-history-table"
      className="bg-[var(--color-white)] rounded-2xl shadow-sm overflow-hidden mt-4 scroll-mt-24"
    >
      {/* Header — icon + title on left, button on right, always side-by-side */}
      <div className="flex flex-row items-start sm:items-center justify-between gap-3 p-4 sm:p-5">
        {/* Left: icon + title */}
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] text-[var(--color-primary)]">
            <ShoppingBag size={23} strokeWidth={2.2} />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-[18px] sm:text-[20px] font-bold text-[var(--color-black)] leading-tight">
                Customer Credit Orders
              </h2>
              <span className="text-[10px] sm:text-[11px] font-semibold text-[var(--color-primary)] whitespace-nowrap">
                Active
              </span>
            </div>
            <p className="text-[11px] sm:text-[12px] text-[var(--color-muted-text)] mt-0.5 leading-relaxed">
              View and manage all customer credit order records
            </p>
          </div>
        </div>

        {/* Right: View All Orders button — shrinks to icon-only on very small screens */}
        <button
          onClick={() => navigate(`/all-customer-orders/${customerId}`)}
          className="shrink-0 h-10 px-3 sm:px-4 rounded-xl bg-[var(--color-primary)] text-white text-sm font-medium hover:opacity-90 transition whitespace-nowrap"
        >
          <span className="hidden sm:inline">View All Orders</span>
          <span className="sm:hidden">View All</span>
        </button>
      </div>

      {/* Top bar — total orders count */}
      <div className="flex flex-row items-center justify-between gap-3 px-4 sm:px-5 py-3 border-t border-b border-[var(--color-border)] bg-[var(--color-white)]">
        <p className="text-[12px] sm:text-[13px] font-semibold text-[var(--color-black)]">
          Total Orders:{" "}
          <span className="text-[var(--color-primary)]">{orders.length}</span>
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full" style={{ minWidth: 580 }}>
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-[var(--color-gray)] font-semibold text-[var(--color-black)]">
              {["Order ID", "Item", "Date", "Amount", "Status", "Action"].map(
                (h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-3 text-[10.5px] font-bold uppercase tracking-wider whitespace-nowrap"
                  >
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>

          <tbody>
            {isLoading ? (
              <tr>
                <td
                  colSpan={6}
                  className="py-16 text-center text-sm text-[var(--color-muted-text)]"
                >
                  Loading orders...
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="py-16 text-center text-sm text-[var(--color-muted-text)]"
                >
                  No orders found.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr
                  key={order.orderId}
                  className="border-b border-[var(--color-border)] hover:bg-[var(--color-muted)] transition-colors last:border-b-0"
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

                  <td className="px-4 py-3 text-[13px] text-[var(--color-muted-text)] whitespace-nowrap">
                    {formatDate(order.orderedDate)}
                  </td>

                  <td className="px-4 py-3 text-[13px] font-bold text-[var(--color-black)]">
                    ₹{Number(order.orderAmount).toLocaleString("en-IN")}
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
                      title="View Order"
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

      {/* Pagination */}
      <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-t border-[var(--color-border)] bg-[var(--color-white)]">
        <span className="text-[11.5px] text-[var(--color-muted-text)]">
          Showing 1–{orders.length} of {orders.length} orders
        </span>
        <div className="flex gap-1.5">
          {["‹", "1", "›"].map((p, i) => (
            <button
              key={i}
              className={`w-[32px] h-[32px] rounded-[10px] text-[12px] border font-medium transition-all ${
                p === "1"
                  ? "bg-[var(--color-primary)] border-[var(--color-primary)] text-[var(--color-white)] shadow-sm"
                  : "bg-[var(--color-white)] border-[var(--color-border)] text-[var(--color-black)] hover:bg-[var(--color-muted)]"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomerOrdersTable;
