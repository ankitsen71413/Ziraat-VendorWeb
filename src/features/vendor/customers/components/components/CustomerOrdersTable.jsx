import React from "react";
import { useNavigate } from "react-router-dom";
import { Eye, ShoppingBag } from "lucide-react";
import SearchBar from "@/components/shared/SearchBar";

export const staticOrders = [
  {
    id: "ORD-10241",
    item: "Blue Pottery Vase",
    qty: 2,
    date: "12 Apr 2026",
    amount: "₹1,240",
    payment: "UPI",
    status: "Delivered",
  },
  {
    id: "ORD-10198",
    item: "Pashmina Shawl",
    qty: 1,
    date: "05 Apr 2026",
    amount: "₹3,500",
    payment: "Card",
    status: "Shipped",
  },
  {
    id: "ORD-10145",
    item: "Embroidered Kurti",
    qty: 3,
    date: "28 Mar 2026",
    amount: "₹2,100",
    payment: "COD",
    status: "Processing",
  },
  {
    id: "ORD-10089",
    item: "Wooden Elephant Set",
    qty: 1,
    date: "15 Mar 2026",
    amount: "₹890",
    payment: "UPI",
    status: "Delivered",
  },
  {
    id: "ORD-10034",
    item: "Copper Water Bottle",
    qty: 2,
    date: "02 Mar 2026",
    amount: "₹760",
    payment: "Wallet",
    status: "Pending",
  },
  {
    id: "ORD-09987",
    item: "Silk Saree",
    qty: 1,
    date: "18 Feb 2026",
    amount: "₹4,200",
    payment: "Card",
    status: "Cancelled",
  },
  {
    id: "ORD-09945",
    item: "Brass Candle Holders",
    qty: 4, 
    date: "05 Feb 2026",
    amount: "₹1,600",
    payment: "Credit",
    status: "Delivered",
  },

  {
    id: "ORD-09876",
    item: "Hand-painted Ceramic Plate",
    qty: 2,
    date: "22 Jan 2026",
    amount: "₹1,100",
    payment: "Credit",
    status: "Shipped",
  },

  {
    id: "ORD-09812",
    item: "Traditional Rajasthani Puppet",
    qty: 1, 
    date: "10 Jan 2026",
    amount: "₹550",
    payment: "Credit",
    status: "Processing",
  },

];

const statusConfig = {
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
  const cfg = statusConfig[status] || statusConfig.Pending;

  return (
    <span
      className={`inline-flex items-center gap-1.5  py-1 rounded-full text-[10.5px] font-bold ${cfg.bg} ${cfg.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />

      {status}
    </span>
  );
};

const CustomerOrdersTable = ({
  orders = staticOrders,
}) => {
  const navigate = useNavigate();

  return (
  <div
  id="customer-history-table"
  className="bg-[var(--color-white)] rounded-2xl border border-[var(--color-border)] shadow-sm overflow-hidden mt-4 scroll-mt-24"
>
{/* Header Title Section */}
<div className=" py-4 border-b border-[var(--color-border)] bg-[var(--color-white)]">
  <div
    className="
      flex flex-col
      sm:flex-row
      sm:items-center
      sm:justify-between
      gap-4
    "
  >
    {/* Left */}
    <div className="flex items-start sm:items-center gap-3 min-w-0">
      {/* Icon */}
      <div
        className="
          w-10 h-10
          sm:w-12 sm:h-12
          rounded-2xl
          bg-[var(--color-secondary)]
          text-[var(--color-white)]
          flex items-center justify-center
          shadow-sm
          shrink-0
        "
      >
        <ShoppingBag
          size={20}
          strokeWidth={2.2}
        />
      </div>

      {/* Text */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <h2
            className="
              text-[16px]
              sm:text-[18px]
              font-bold
              text-[var(--color-black)]
              tracking-tight
              break-words
            "
          >
            Customer Orders
          </h2>

          <div
            className="
             py-1
              rounded-full
              border border-[var(--color-border)]
              bg-[var(--color-muted)]
              shrink-0
            "
          >
            <span className="text-[10px] sm:text-[11px] font-semibold text-[var(--color-primary)] whitespace-nowrap">
              Active
            </span>
          </div>
        </div>

        <p
          className="
            text-[11px]
            sm:text-[12px]
            text-[var(--color-muted-text)]
            mt-1
            leading-relaxed
          "
        >
          View and manage all customer
          order records
        </p>
      </div>
    </div>

   
  </div>
</div>

     {/* Top bar */}
<div
  className="
    flex flex-col
    sm:flex-row
    sm:items-center
    sm:justify-between
    gap-3
  
    py-3.5
    border-b
    border-[var(--color-border)]
    bg-[var(--color-white)]
  "
>
  {/* Left */}
  <p
    className="
      text-[12px]
      sm:text-[13px]
      font-semibold
      text-[var(--color-black)]
      whitespace-nowrap
    "
  >
    Total Orders:{" "}
    <span className="text-[var(--color-primary)]">
      {orders.length}
    </span>
  </p>

  {/* Search */}
  <div className="w-full sm:w-[280px] md:w-[320px] lg:w-[360px]">
    <SearchBar />
  </div>
</div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table
          className="w-full"
          style={{ minWidth: 580 }}
        >
          <thead>
            <tr className="bg-[var(--color-muted)] border-b border-[var(--color-border)]">
              {[
                "Order ID",
                "Item",
                "Date",
                "Amount",
                "Payment",
                "Status",
                
                "Action",
                
              ].map((h) => (
                <th
                  key={h}
                  className="text-left px-4 py-3 text-[10.5px] font-bold text-[var(--color-muted-text)] uppercase tracking-wider whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-[var(--color-border)] hover:bg-[var(--color-muted)] transition-colors last:border-b-0"
              >
                <td className="px-4 py-3">
                  <span className="text-[12.5px] font-bold text-[var(--color-primary)]">
                    #{order.id}
                  </span>
                </td>

                <td className="px-4 py-3">
                  <div className="text-[13px] font-medium text-[var(--color-black)]">
                    {order.item}
                  </div>

                  <div className="text-[11px] text-[var(--color-muted-text)]">
                    Qty: {order.qty}
                  </div>
                </td>

                <td className="px-4 py-3 text-[13px] text-[var(--color-muted-text)] whitespace-nowrap">
                  {order.date}
                </td>

                <td className="px-4 py-3 text-[13px] font-bold text-[var(--color-black)]">
                  {order.amount}
                </td>

                <td className="px-4 py-3 text-[13px] text-[var(--color-muted-text)]">
                  {order.payment}
                </td>

                <td className="px-4 py-3">
                  <StatusBadge status={order.status} />
                </td>

                <td className="px-4 py-3">
                  <button
                    onClick={() =>
                      navigate(
                        `/customer-order-details/${order.id}`,
                      )
                    }
                    className="w-[36px] h-[36px] rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] flex items-center justify-center text-[var(--color-muted-text)] hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)] hover:text-[var(--color-white)] transition-all shadow-sm"
                    title="View Order"
                  >
                    <Eye size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-5 py-3 border-t border-[var(--color-border)] bg-[var(--color-white)]">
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