import React from "react";
import { useNavigate } from "react-router-dom";
import { Eye } from "lucide-react";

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
];

const statusConfig = {
  Delivered: {
    bg: "bg-green-100",
    text: "text-green-700",
    dot: "bg-green-500",
  },
  Shipped: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    dot: "bg-emerald-400",
  },
  Processing: { bg: "bg-blue-50", text: "text-blue-600", dot: "bg-blue-500" },
  Pending: {
    bg: "bg-yellow-50",
    text: "text-yellow-700",
    dot: "bg-yellow-500",
  },
  Cancelled: { bg: "bg-red-50", text: "text-red-600", dot: "bg-red-500" },
};

const StatusBadge = ({ status }) => {
  const cfg = statusConfig[status] || statusConfig.Pending;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold ${cfg.bg} ${cfg.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {status}
    </span>
  );
};

const CustomerOrdersTable = ({ orders = staticOrders }) => {
  const navigate = useNavigate();

  return (
    <div
      className="bg-white rounded-2xl shadow-sm overflow-hidden"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
        <p className="text-[13px] font-semibold text-gray-700">
          Total Orders: <span className="text-[#2d6b06]">{orders.length}</span>
        </p>
        {/* <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 text-[12px] text-gray-400">
          🔍 Search orders...
        </div> */}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full" style={{ minWidth: 580 }}>
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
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
                  className="text-left px-4 py-3 text-[10.5px] font-bold text-gray-400 uppercase tracking-wider whitespace-nowrap"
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
                className="border-b border-gray-50 hover:bg-[#fafff8] transition-colors last:border-b-0"
              >
                <td className="px-4 py-3">
                  <span className="text-[12.5px] font-bold text-[#2d6b06]">
                    #{order.id}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="text-[13px] font-medium text-gray-800">
                    {order.item}
                  </div>
                  <div className="text-[11px] text-gray-400">
                    Qty: {order.qty}
                  </div>
                </td>
                <td className="px-4 py-3 text-[13px] text-gray-600 whitespace-nowrap">
                  {order.date}
                </td>
                <td className="px-4 py-3 text-[13px] font-bold text-gray-800">
                  {order.amount}
                </td>
                <td className="px-4 py-3 text-[13px] text-gray-600">
                  {order.payment}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={order.status} />
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() =>
                      navigate(`/customer-order-details/${order.id}`)
                    }
                    className="w-[34px] h-[34px] rounded-[9px] border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:bg-[#2d6b06] hover:border-[#2d6b06] hover:text-white transition-all"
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
      <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100">
        <span className="text-[11.5px] text-gray-400">
          Showing 1–{orders.length} of {orders.length} orders
        </span>
        <div className="flex gap-1.5">
          {["‹", "1", "›"].map((p, i) => (
            <button
              key={i}
              className={`w-[30px] h-[30px] rounded-[8px] text-[12px] border font-medium transition-all ${p === "1" ? "bg-[#2d6b06] border-[#2d6b06] text-white" : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"}`}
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
