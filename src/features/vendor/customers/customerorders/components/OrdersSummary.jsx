import React, { useState } from "react";
import {
  Smartphone, CreditCard, Home, Wallet, Landmark,
  IndianRupee, Package, TrendingUp, CheckCircle2,
  XCircle, Truck, Clock,
} from "lucide-react";

// ── Config ────────────────────────────────────────────────────────────────────
const paymentConfig = {
  UPI: {
    icon: Smartphone,
    color: "var(--color-primary)",
    bg: "rgba(45, 107, 6, 0.08)",
    label: "UPI Transfer",
    sub: "Instant bank transfer",
  },
  Card: {
    icon: CreditCard,
    color: "var(--color-secondary)",
    bg: "rgba(199, 97, 31, 0.08)",
    label: "Debit Card",
    sub: "Visa / Mastercard",
  },
  COD: {
    icon: Home,
    color: "var(--color-black)",
    bg: "var(--color-muted)",
    label: "Cash on Delivery",
    sub: "Pay at doorstep",
  },
  Wallet: {
    icon: Wallet,
    color: "var(--color-primary)",
    bg: "rgba(45, 107, 6, 0.08)",
    label: "Wallet",
    sub: "Prepaid balance",
  },
  Credit: {
    icon: Landmark,
    color: "var(--color-secondary)",
    bg: "rgba(199, 97, 31, 0.08)",
    label: "Credit Line",
    sub: "Buy now, pay later",
  },
};

const statConfig = [
  {
    key: "total",
    label: "Total Orders",
    icon: Package,
    color: "var(--color-black)",
    bg: "rgba(34, 34, 34, 0.05)",
  },
  {
    key: "revenue",
    label: "Revenue",
    icon: TrendingUp,
    color: "var(--color-primary)",
    bg: "rgba(45, 107, 6, 0.08)",
  },
  {
    key: "delivered",
    label: "Delivered",
    icon: CheckCircle2,
    color: "var(--color-primary)",
    bg: "rgba(45, 107, 6, 0.08)",
  },
  {
    key: "shipped",
    label: "Shipped",
    icon: Truck,
    color: "var(--color-secondary)",
    bg: "rgba(199, 97, 31, 0.08)",
  },
  {
    key: "pending",
    label: "Pending",
    icon: Clock,
    color: "var(--color-secondary)",
    bg: "rgba(199, 97, 31, 0.08)",
  },
  {
    key: "cancelled",
    label: "Cancelled",
    icon: XCircle,
    color: "var(--color-error)",
    bg: "rgba(244, 67, 54, 0.08)",
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
const parseAmount = (str) => Number(str.toString().replace(/[₹,]/g, ""));
const formatAmount = (n) => `₹${n.toLocaleString("en-IN")}`;
const shortAmount = (n) => {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(1)}Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(1)}K`;
  return formatAmount(n);
};

// ── Sub-components ────────────────────────────────────────────────────────────
const VDivider = () => (
  <div
    style={{
      width: 1,
      background: "var(--color-border)",
      alignSelf: "stretch",
      flexShrink: 0,
    }}
  />
);



// ── Main component ────────────────────────────────────────────────────────────
const OrdersSummary = ({ orders = [] }) => {
  const [hoveredStat, setHoveredStat] = useState(null);
  const [hoveredPayment, setHoveredPayment] = useState(null);

  const totalRevenue = orders.reduce((s, o) => s + parseAmount(o.amount), 0);
  const delivered = orders.filter((o) => o.status === "Delivered").length;
  const shipped = orders.filter((o) => o.status === "Shipped").length;
  const cancelled = orders.filter((o) => o.status === "Cancelled").length;
  const pending = orders.filter((o) => o.status === "Pending").length;
  const deliveryRate = orders.length > 0 ? Math.round((delivered / orders.length) * 100) : 0;

  const statValues = { total: orders.length, revenue: totalRevenue, delivered, shipped, pending, cancelled };

  const paymentMap = orders.reduce((acc, o) => {
    if (!acc[o.payment]) acc[o.payment] = { count: 0, total: 0 };
    acc[o.payment].count += 1;
    acc[o.payment].total += parseAmount(o.amount);
    return acc;
  }, {});

  const paymentEntries = Object.entries(paymentMap).sort((a, b) => b[1].total - a[1].total);
  const maxTotal = paymentEntries[0]?.[1]?.total || 1;

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif", marginTop: 16, display: "flex", flexDirection: "column", gap: 14 }}>

     {/* ── STAT STRIP ── */}
<div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 14,
    width: "100%",
  }}
>
  {statConfig.map(({ key, label, icon: Icon, color, bg }) => {
    const isHov = hoveredStat === key;
    const val = statValues[key];

    return (
      <div
        key={key}
        onMouseEnter={() => setHoveredStat(key)}
        onMouseLeave={() => setHoveredStat(null)}
        style={{
          position: "relative",
          border: "1.5px solid var(--color-border)",
          borderRadius: 22,
        
          padding: "18px",
          minHeight: 110,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
       
          overflow: "hidden",
          cursor: "default",
        }}
      >
       

        {/* top */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            position: "relative",
            zIndex: 2,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 500,
               
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: 8,
              }}
            >
              {label}
            </div>

            <div
              style={{
                fontSize: "25px",
                fontWeight: 600,
                color,
                letterSpacing: "-0.04em",
                lineHeight: 1,
              }}
            >
              {key === "revenue"
                ? shortAmount(val)
                : val}
            </div>
          </div>

          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: 14,
              background: bg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
             
            }}
          >
            <Icon
              size={17}
              color={color}
              strokeWidth={2.2}
            />
          </div>
        </div>

        

       
      </div>
    );
  })}
</div>

    
    </div>
  );
};

export default OrdersSummary;