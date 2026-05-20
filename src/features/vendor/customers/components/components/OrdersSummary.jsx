import React, { useState, useEffect } from "react";
import {
  Smartphone,
  CreditCard,
  Home,
  Wallet,
  Landmark,
  Package,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Truck,
  Clock,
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
const parseAmount = (str) =>
  Number(str.toString().replace(/[₹,]/g, ""));

const formatAmount = (n) =>
  `₹${n.toLocaleString("en-IN")}`;

const shortAmount = (n) => {
  if (n >= 10000000)
    return `₹${(n / 10000000).toFixed(1)}Cr`;
  if (n >= 100000)
    return `₹${(n / 100000).toFixed(1)}L`;
  if (n >= 1000)
    return `₹${(n / 1000).toFixed(1)}K`;
  return formatAmount(n);
};

// ── Main Component ────────────────────────────────────────────────────────────
const OrdersSummary = ({ orders = [] }) => {
  const [hoveredStat, setHoveredStat] = useState(null);
  const [screenWidth, setScreenWidth] = useState(
    window.innerWidth
  );

  useEffect(() => {
    const handleResize = () =>
      setScreenWidth(window.innerWidth);

    window.addEventListener(
      "resize",
      handleResize
    );

    return () =>
      window.removeEventListener(
        "resize",
        handleResize
      );
  }, []);

  const totalRevenue = orders.reduce(
    (sum, order) =>
      sum + parseAmount(order.amount),
    0
  );

  const delivered = orders.filter(
    (o) => o.status === "Delivered"
  ).length;

  const shipped = orders.filter(
    (o) => o.status === "Shipped"
  ).length;

  const cancelled = orders.filter(
    (o) => o.status === "Cancelled"
  ).length;

  const pending = orders.filter(
    (o) => o.status === "Pending"
  ).length;

  const statValues = {
    total: orders.length,
    revenue: totalRevenue,
    delivered,
    shipped,
    pending,
    cancelled,
  };

  // Responsive Grid
  const getColumns = () => {
    if (screenWidth < 768)
      return "repeat(2, 1fr)";
    if (screenWidth < 1024)
      return "repeat(3, 1fr)";
    return "repeat(6, 1fr)";
  };

  return (
    <div
      style={{
        fontFamily:
          "'Poppins', sans-serif",
        marginTop: 16,
        width: "100%",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            getColumns(),
          gap:
            screenWidth < 480
              ? 10
              : 14,
          width: "100%",
        }}
      >
        {statConfig.map(
          ({
            key,
            label,
            icon: Icon,
            color,
            bg,
          }) => {
            const val =
              statValues[key];

            return (
              <div
                key={key}
                onMouseEnter={() =>
                  setHoveredStat(
                    key
                  )
                }
                onMouseLeave={() =>
                  setHoveredStat(
                    null
                  )
                }
                style={{
                  position:
                    "relative",
                  border:
                    "1.5px solid var(--color-border)",
                  borderRadius:
                    screenWidth <
                    480
                      ? 18
                      : 24,
                  padding:
                    screenWidth <
                    480
                      ? "14px"
                      : screenWidth <
                        768
                      ? "16px"
                      : "20px",
                  minHeight:
                    screenWidth <
                    480
                      ? 88
                      : screenWidth <
                        768
                      ? 100
                      : 115,
                  display:
                    "flex",
                  flexDirection:
                    "column",
                  justifyContent:
                    "space-between",
                  overflow:
                    "hidden",
                  transition:
                    "all 0.25s ease",
                  background:
                    hoveredStat ===
                    key
                      ? "rgba(0,0,0,0.02)"
                      : "var(--color-white)",
                  cursor:
                    "default",
                }}
              >
                {/* Top */}
                <div
                  style={{
                    display:
                      "flex",
                    justifyContent:
                      "space-between",
                    alignItems:
                      "flex-start",
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    <div
                      style={{
                        fontSize:
                          screenWidth <
                          480
                            ? 9
                            : 11,
                        fontWeight: 500,
                        textTransform:
                          "uppercase",
                        letterSpacing:
                          "0.08em",
                        marginBottom: 8,
                        color:
                          "var(--color-text-secondary)",
                        lineHeight: 1.4,
                      }}
                    >
                      {label}
                    </div>

                    <div
                      style={{
                        fontSize:
                          screenWidth <
                          480
                            ? 18
                            : screenWidth <
                              768
                            ? 22
                            : 26,
                        fontWeight: 600,
                        color,
                        letterSpacing:
                          "-0.04em",
                        lineHeight: 1,
                        wordBreak:
                          "break-word",
                      }}
                    >
                      {key ===
                      "revenue"
                        ? shortAmount(
                            val
                          )
                        : val}
                    </div>
                  </div>

                  {/* Icon */}
                  <div
                    style={{
                      width:
                        screenWidth <
                        480
                          ? 36
                          : 48,
                      height:
                        screenWidth <
                        480
                          ? 36
                          : 48,
                      borderRadius: 12,
                      background:
                        bg,
                      display:
                        "flex",
                      alignItems:
                        "center",
                      justifyContent:
                        "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon
                      size={
                        screenWidth <
                        480
                          ? 16
                          : 20
                      }
                      color={
                        color
                      }
                      strokeWidth={
                        2.2
                      }
                    />
                  </div>
                </div>
              </div>
            );
          }
        )}
      </div>
    </div>
  );
};

export default OrdersSummary;