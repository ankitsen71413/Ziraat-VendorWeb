import React from "react";
import { useNavigate } from "react-router-dom";

const order = {
  id: 492,
  customerId: 20125,
  customerName: "Sahil",
  customerEmail: "7780923675@handicraft.com",
  createdOn: "2026-05-04T06:15:08.9537519+00:00",
  orderStatusString: "Complete",
  orderStatus: 70,
  subtotal: 12.73,
  discountAmount: 13.0,
  subTotalWithDiscount: 12.73,
  taxAmount: 1.27,
  shippingAmount: 0.0,
  orderTotal: 1.0,
  shippingMethod: "Free",
  paymentMethod: "CashOnDelivery",
  paymentFeeAmount: 0.0,
  subtotalString: "$12.73",
  discountAmountString: "$13.00",
  subtotalWithDiscountString: "$12.73",
  taxAmountString: "$1.27",
  shippingAmountString: "$0.00",
  paymentFeeAmountString: "$0.00",
  orderTotalString: "$1.00",
  shippingAddress: {
    contactName: "Aaqib Bhat",
    phone: "9906999999",
    addressLine1: "srinagar",
    addressLine2: "Srinagar, srinagar, Jammu and Kashmir, 190001",
    districtName: "Srinagar",
    zipCode: "190001",
    stateOrProvinceName: "Jammu and Kashmir",
    cityName: "srinagar",
  },
  orderItems: [
    {
      id: 634,
      productId: 76,
      productName: "Octagonal Brass Tray",
      productImage:
        "https://codestrixstorage.blob.core.windows.net/handicraftcontainer/1b900a50-46fc-4053-9d1a-443331ed44df.png",
      productPrice: 12.73,
      quantity: 1,
      taxAmount: 1.27,
      taxPercent: 10.0,
      discountAmount: 13.0,
      total: 12.73,
      rowTotal: 1.0,
      productPriceString: "$12.73",
      discountAmountString: "$13.00",
      taxAmountString: "$1.27",
      rowTotalString: "$1.00",
      variationOptions: [],
    },
  ],
  orderNote: null,
};

const formatDate = (iso) => {
  const d = new Date(iso);
  return (
    d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }) +
    ` · ${d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`
  );
};

const formatPayment = (str) => str.replace(/([A-Z])/g, " $1").trim();

const statusColor = (s) => {
  const map = {
    Complete: {
      bg: "bg-green-100",
      text: "text-green-700",
      dot: "bg-green-500",
    },
    Pending: {
      bg: "bg-yellow-100",
      text: "text-yellow-700",
      dot: "bg-yellow-500",
    },
    Processing: {
      bg: "bg-blue-100",
      text: "text-blue-700",
      dot: "bg-blue-500",
    },
    Cancelled: { bg: "bg-red-100", text: "text-red-700", dot: "bg-red-500" },
    Shipped: { bg: "bg-teal-100", text: "text-teal-700", dot: "bg-teal-500" },
  };
  return (
    map[s] || { bg: "bg-gray-100", text: "text-gray-700", dot: "bg-gray-400" }
  );
};

/* ── Small reusables ── */
const SectionCard = ({ title, children }) => (
  <div className="bg-white rounded-2xl shadow-sm p-4 mb-3">
    <div className="flex items-center gap-2 mb-3">
      <span className="text-[11px] font-bold text-[#2d6b06] uppercase tracking-widest">
        {title}
      </span>
      <div className="flex-1 h-[1.5px] bg-gradient-to-r from-[#d1e8c7] to-transparent" />
    </div>
    {children}
  </div>
);

const Row = ({ label, value, valueClass = "text-gray-800" }) => (
  <div className="flex justify-between items-start py-2 border-b border-gray-50 last:border-b-0">
    <span className="text-[12px] text-gray-400 font-medium">{label}</span>
    <span
      className={`text-[12.5px] font-semibold text-right ml-4 ${valueClass}`}
    >
      {value}
    </span>
  </div>
);

const TotalRow = ({
  label,
  value,
  bold = false,
  valueClass = "text-gray-800",
}) => (
  <div
    className={`flex justify-between items-center py-2 ${bold ? "border-t border-gray-200 mt-1 pt-3" : "border-b border-gray-50 last:border-b-0"}`}
  >
    <span
      className={`text-[12px] ${bold ? "font-bold text-gray-800" : "text-gray-400 font-medium"}`}
    >
      {label}
    </span>
    <span className={`text-[13px] font-bold ${valueClass}`}>{value}</span>
  </div>
);

/* ── Main Component ── */
const CustomerOrderDetails = () => {
  const sc = statusColor(order.orderStatusString);
  const addr = order.shippingAddress;
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen  p-4 pb-10"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* ── Header ── */}
      <div className="flex items-center gap-3 mb-4">
        <button
          className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center shadow-sm text-base"
          onClick={() => navigate(-1)}
        >
          ←
        </button>
        <div>
          <h1 className="text-[16px] font-bold text-gray-900 leading-tight">
            Order #{order.id}
          </h1>
          <p className="text-[10.5px] text-gray-400">
            {formatDate(order.createdOn)}
          </p>
        </div>
        <div className="ml-auto">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold ${sc.bg} ${sc.text}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
            {order.orderStatusString}
          </span>
        </div>
      </div>

      {/* ── Customer Info ── */}
      <SectionCard title="Customer">
        <Row label="Name" value={order.customerName} />
        <Row label="Email" value={order.customerEmail} />
        <Row label="Customer ID" value={`#${order.customerId}`} />
      </SectionCard>

      {/* ── Order Items ── */}
      <SectionCard title="Order Items">
        {order.orderItems.map((item) => (
          <div
            key={item.id}
            className="flex gap-3 py-2 border-b border-gray-50 last:border-b-0"
          >
            <img
              src={item.productImage}
              alt={item.productName}
              className="w-16 h-16 rounded-xl object-cover bg-gray-100 flex-shrink-0 border border-gray-100"
              onError={(e) => {
                e.target.style.background = "#f3f4f6";
                e.target.src = "";
              }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold text-gray-900 leading-tight mb-1">
                {item.productName}
              </p>
              <div className="grid grid-cols-2 gap-x-2 gap-y-0.5">
                <span className="text-[10.5px] text-gray-400">Price</span>
                <span className="text-[10.5px] font-semibold text-gray-700 text-right">
                  {item.productPriceString}
                </span>
                <span className="text-[10.5px] text-gray-400">Qty</span>
                <span className="text-[10.5px] font-semibold text-gray-700 text-right">
                  {item.quantity}
                </span>
                <span className="text-[10.5px] text-gray-400">Discount</span>
                <span className="text-[10.5px] font-semibold text-red-500 text-right">
                  −{item.discountAmountString}
                </span>
                <span className="text-[10.5px] text-gray-400">
                  Tax ({item.taxPercent}%)
                </span>
                <span className="text-[10.5px] font-semibold text-gray-700 text-right">
                  {item.taxAmountString}
                </span>
                <span className="text-[10.5px] font-bold text-gray-800">
                  Row Total
                </span>
                <span className="text-[10.5px] font-bold text-[#2d6b06] text-right">
                  {item.rowTotalString}
                </span>
              </div>
            </div>
          </div>
        ))}
      </SectionCard>

      {/* ── Shipping Address ── */}
      <SectionCard title="Shipping Address">
        <Row label="Contact" value={addr.contactName} />
        <Row label="Phone" value={addr.phone} />
        <Row label="Address" value={addr.addressLine1} />
        <Row label="City" value={addr.cityName} />
        <Row label="District" value={addr.districtName} />
        <Row label="State" value={addr.stateOrProvinceName} />
        <Row label="ZIP" value={addr.zipCode} />
      </SectionCard>

      {/* ── Payment & Shipping ── */}
      <SectionCard title="Payment & Shipping">
        <Row
          label="Payment Method"
          value={formatPayment(order.paymentMethod)}
        />
        <Row label="Shipping Method" value={order.shippingMethod} />
        <Row label="Payment Fee" value={order.paymentFeeAmountString} />
      </SectionCard>

      {/* ── Price Breakdown ── */}
      <SectionCard title="Price Breakdown">
        <TotalRow label="Subtotal" value={order.subtotalString} />
        <TotalRow
          label="Discount"
          value={`−${order.discountAmountString}`}
          valueClass="text-red-500"
        />
        <TotalRow label="Tax" value={order.taxAmountString} />
        <TotalRow label="Shipping" value={order.shippingAmountString} />
        <TotalRow
          label="Order Total"
          value={order.orderTotalString}
          bold
          valueClass="text-[#2d6b06]"
        />
      </SectionCard>

      {/* ── Order Note ── */}
      {order.orderNote && (
        <SectionCard title="Order Note">
          <p className="text-[12.5px] text-gray-600">{order.orderNote}</p>
        </SectionCard>
      )}
    </div>
  );
};

export default CustomerOrderDetails;
