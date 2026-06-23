import { useState, useMemo, useEffect } from "react";
import {
  EyeIcon,
  SlidersHorizontal,
  X,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ShoppingBag,
  CheckCircle2,
  Wallet,
  Truck,
  Clock3,
  AlertTriangle,
  XCircle,
  PackageCheck,
  CreditCard,
} from "lucide-react";
import { useForm, FormProvider, useWatch } from "react-hook-form";
import Pagination from "../../products/components/Pagination";
import { useNavigate } from "react-router-dom";
import FormNumberInput from "@/components/shared/custom-inputs/FormPhoneInput";
import SingleSelectDropdown from "@/components/shared/form/inputs/SearchableDropdown";
import FormInput from "@/components/shared/custom-inputs/FormInput";
import { DateInput } from "../../products/components/DateInput";

// ─────────────────────────────────────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────────────────────────────────────

const PER_PAGE = 10;

const STATUS_OPTIONS = [
  { value: "New", label: "New" },
  { value: "Shipped", label: "Shipped" },
  { value: "Shipping", label: "Shipping" },
  { value: "Delivered", label: "Delivered" },
  { value: "Onhold", label: "Onhold" },
  { value: "Canceled", label: "Canceled" },
  { value: "PaymentReceived", label: "Payment Received" },
];

// ─────────────────────────────────────────────────────────────────────────────
// Hook: detect mobile
// ─────────────────────────────────────────────────────────────────────────────

function useIsMobile(breakpoint = 640) {
  const [isMobile, setIsMobile] = useState(
    () => window.innerWidth < breakpoint,
  );

  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, [breakpoint]);

  return isMobile;
}

// ─────────────────────────────────────────────────────────────────────────────
// Utilities
// ─────────────────────────────────────────────────────────────────────────────

function normalizeOrder(o) {
  const rawTotalString = o.totalString ?? o.orderTotalString ?? null;
  const fixedTotalString = rawTotalString
    ? "₹" + rawTotalString.replace(/^\$/, "")
    : null;

  return {
    ...o,
    customer: o.customer ?? o.customerName ?? "-",
    total: o.total ?? o.orderTotal ?? 0,
    totalString: fixedTotalString,
    status: o.status ?? o.orderStatus ?? "-",
    created: o.created ?? o.createdOn ?? null,
  };
}

function formatDate(iso) {
  if (!iso) return "-";
  const d = new Date(iso);
  return (
    d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }) +
    " " +
    d.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    })
  );
}

function getTotalRevenue(orders) {
  return orders.reduce((sum, o) => sum + Number(o.total || 0), 0).toFixed(2);
}

// ─────────────────────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────────────────────

function FilterPill({ label, onRemove }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        fontSize: 11,
        fontWeight: 600,
        color: "var(--color-primary)",
        background: "color-mix(in srgb, var(--color-primary) 10%, transparent)",
        border:
          "1px solid color-mix(in srgb, var(--color-primary) 30%, transparent)",
        borderRadius: 999,
        paddingLeft: 10,
        paddingRight: 6,
        paddingTop: 2,
        paddingBottom: 2,
      }}
    >
      {label}
      <button
        onClick={onRemove}
        aria-label={`Remove filter: ${label}`}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 16,
          height: 16,
          borderRadius: "50%",
          border: "none",
          background: "transparent",
          cursor: "pointer",
          color: "inherit",
          padding: 0,
        }}
      >
        <X size={9} />
      </button>
    </span>
  );
}

function getStatusConfig(status) {
  switch (status?.toLowerCase()) {
    case "complete":
    case "delivered":
      return {
        Icon: CheckCircle2,
        style: {
          background:
            "color-mix(in srgb, var(--color-primary) 10%, transparent)",
          color: "var(--color-primary)",
          border:
            "1px solid color-mix(in srgb, var(--color-primary) 20%, transparent)",
        },
      };

    case "shipped":
    case "shipping":
      return {
        Icon: Truck,
        style: {
          background: "var(--color-black-hover)",
          color: "var(--color-black)",
          border: "1px solid var(--color-border)",
        },
      };

    case "processing":
    case "pending":
    case "new":
      return {
        Icon: Clock3,
        style: {
          background: "var(--color-black-hover)",
          color: "var(--color-black)",
          border: "1px solid var(--color-border)",
        },
      };

    case "paymentreceived":
      return {
        Icon: CreditCard,
        style: {
          background:
            "color-mix(in srgb, var(--color-primary) 10%, transparent)",
          color: "var(--color-primary)",
          border:
            "1px solid color-mix(in srgb, var(--color-primary) 20%, transparent)",
        },
      };

    case "delayed":
      return {
        Icon: AlertTriangle,
        style: {
          background:
            "color-mix(in srgb, var(--color-secondary) 10%, transparent)",
          color: "var(--color-secondary)",
          border:
            "1px solid color-mix(in srgb, var(--color-secondary) 20%, transparent)",
        },
      };

    case "cancelled":
    case "canceled":
      return {
        Icon: XCircle,
        style: {
          background:
            "color-mix(in srgb, var(--color-secondary) 10%, transparent)",
          color: "var(--color-secondary)",
          border:
            "1px solid color-mix(in srgb, var(--color-secondary) 20%, transparent)",
        },
      };

    default:
      return {
        Icon: PackageCheck,
        style: {
          background: "var(--color-black-hover)",
          color: "var(--color-black)",
          border: "1px solid var(--color-border)",
        },
      };
  }
}

function StatusBadge({ status }) {
  const { Icon, style } = getStatusConfig(status);

  // Make "PaymentReceived" display as "Payment Received"
  const displayStatus =
    status === "PaymentReceived" ? "Payment Received" : status;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        borderRadius: 999,
        padding: "5px 10px",
        fontSize: 11,
        fontWeight: 600,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      <Icon size={13} strokeWidth={2.2} />
      {displayStatus}
    </span>
  );
}

function CustomerCell({ name }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ color: "var(--color-black)", whiteSpace: "nowrap" }}>
        {name}
      </span>
    </div>
  );
}

function SortableHeader({ label, sortKey, currentSort, onSort }) {
  const isActive = currentSort.key === sortKey;
  const Icon = isActive ? (currentSort.asc ? ArrowUp : ArrowDown) : ArrowUpDown;

  return (
    <th
      onClick={() => onSort(sortKey)}
      style={{
        padding: "12px 14px",
        textAlign: "left",
        fontSize: 10,
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: "0.08em",
        whiteSpace: "nowrap",
        cursor: "pointer",
        userSelect: "none",
        background: "var(--color-gray)",
        borderBottom: "1px solid var(--color-border)",
        color: isActive ? "var(--color-primary)" : "var(--color-black)",
      }}
    >
      <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
        {label}
        <Icon
          size={10}
          style={{ opacity: isActive ? 1 : 0.35, flexShrink: 0 }}
        />
      </span>
    </th>
  );
}

function StatCard({ label, value, sub, icon: Icon, valueColor, isMobile }) {
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: isMobile ? 16 : 24,
        border: "1px solid var(--color-border)",
        background: "var(--color-white)",
        padding: isMobile ? 16 : 20,
        boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        <div style={{ minWidth: 0 }}>
          <p
            style={{
              fontSize: 10,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              color: "var(--color-muted-text)",
              margin: 0,
            }}
          >
            {label}
          </p>
          <h3
            style={{
              margin: "10px 0 0 0",
              fontSize: isMobile ? 24 : 30,
              lineHeight: 1,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: valueColor || "var(--color-black)",
            }}
          >
            {value}
          </h3>
          <div
            style={{
              marginTop: 10,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <div
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: "var(--color-primary)",
                opacity: 0.7,
                flexShrink: 0,
              }}
            />
            <p
              style={{
                fontSize: 11,
                color: "var(--color-muted-text)",
                margin: 0,
              }}
            >
              {sub}
            </p>
          </div>
        </div>

        {Icon && (
          <div
            style={{
              flexShrink: 0,
              width: isMobile ? 44 : 56,
              height: isMobile ? 44 : 56,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: isMobile ? 14 : 20,
              background:
                "linear-gradient(135deg, color-mix(in srgb, var(--color-primary) 15%, transparent), color-mix(in srgb, var(--color-primary) 5%, transparent))",
            }}
          >
            <Icon
              size={isMobile ? 20 : 24}
              style={{ color: "var(--color-primary)" }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function MobileOrderCard({ order, onView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: "14px 16px",
        borderBottom: "1px solid var(--color-border)",
        background: hovered
          ? "color-mix(in srgb, var(--color-gray) 60%, transparent)"
          : "var(--color-white)",
        transition: "background 0.15s",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              fontWeight: 700,
              fontSize: 13,
              color: "var(--color-primary)",
            }}
          >
            #{order.id}
          </span>
          <StatusBadge status={order.status} />
        </div>

        <button
          title="View order"
          onClick={() => onView(order)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 32,
            height: 32,
            borderRadius: 8,
            border: "1px solid var(--color-border)",
            background: "transparent",
            color: "var(--color-muted-text)",
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          <EyeIcon size={15} />
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "6px 12px",
        }}
      >
        <div>
          <p
            style={{
              fontSize: 10,
              color: "var(--color-muted-text)",
              margin: "0 0 2px 0",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              fontWeight: 600,
            }}
          >
            Customer
          </p>
          <p
            style={{
              fontSize: 13,
              color: "var(--color-black)",
              margin: 0,
              fontWeight: 500,
            }}
          >
            {order.customer}
          </p>
        </div>

        <div>
          <p
            style={{
              fontSize: 10,
              color: "var(--color-muted-text)",
              margin: "0 0 2px 0",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              fontWeight: 600,
            }}
          >
            Total
          </p>
          <p
            style={{
              fontSize: 13,
              color: "var(--color-black)",
              margin: 0,
              fontWeight: 700,
            }}
          >
            {order.orderTotal || `₹ ${Number(order.total || 0).toFixed(2)}`}
          </p>
        </div>

        <div style={{ gridColumn: "1 / -1" }}>
          <p
            style={{
              fontSize: 10,
              color: "var(--color-muted-text)",
              margin: "0 0 2px 0",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              fontWeight: 600,
            }}
          >
            Created
          </p>
          <p
            style={{
              fontSize: 11,
              color: "var(--color-muted-text)",
              margin: 0,
            }}
          >
            {formatDate(order.created)}
          </p>
        </div>
      </div>
    </div>
  );
}

const fieldWrap = {
  display: "flex",
  flexDirection: "column",
  gap: 5,
};

const labelStyle = {
  fontSize: 10,
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  color: "var(--color-muted-text)",
};

function FilterPanel({
  isMobile,
  filterFrom,
  filterTo,
  setFilterFrom,
  setFilterTo,
  activeFilters,
  onClearAll,
}) {
  return (
    <div
      style={{
        padding: isMobile ? "12px" : "16px",
        borderBottom: "1px solid var(--color-border)",
        background: "color-mix(in srgb, var(--color-gray) 40%, transparent)",
      }}
    >
      <p
        style={{
          fontSize: 10,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          color: "var(--color-muted-text)",
          margin: "0 0 12px 0",
        }}
      >
        Filter Orders
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(4, 1fr)",
          gap: 12,
          alignItems: "end",
        }}
      >
        <div style={fieldWrap}>
          <label style={labelStyle}>Order ID</label>
          <FormNumberInput
            name="filterId"
            type="text"
            placeholder="e.g. 21"
            showInputLabel={false}
          />
        </div>

        <div style={fieldWrap}>
          <label style={labelStyle}>Status</label>
          <SingleSelectDropdown
            name="filterStatus"
            options={STATUS_OPTIONS}
            optional
            placeholder="All statuses"
          />
        </div>

        <div style={fieldWrap}>
          <label style={labelStyle}>Customer</label>
          <FormInput
            name="filterCustomer"
            type="text"
            placeholder="Search customer"
            showInputLabel={false}
          />
        </div>

        <div style={fieldWrap}>
          <label style={labelStyle}>Date Range</label>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <DateInput
              label="From"
              value={filterFrom}
              onChange={(val) => setFilterFrom(val)}
            />
            <DateInput
              label="To"
              value={filterTo}
              onChange={(val) => setFilterTo(val)}
            />
          </div>
        </div>
      </div>

      <div
        style={{
          height: "1px",
          background: "var(--color-border)",
          margin: "14px 0 0 0",
        }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: 10,
          flexWrap: "wrap",
          gap: 8,
          minHeight: 32,
        }}
      >
        {activeFilters.length > 0 ? (
          <>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {activeFilters.map((f) => (
                <FilterPill key={f.label} label={f.label} onRemove={f.clear} />
              ))}
            </div>
            <button
              type="button"
              onClick={onClearAll}
              style={{
                fontSize: 12,
                color: "var(--color-muted-text)",
                background: "none",
                border: "none",
                cursor: "pointer",
                textDecoration: "underline",
                textUnderlineOffset: 3,
                padding: 0,
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              Clear all
            </button>
          </>
        ) : (
          <span style={{ fontSize: 12, color: "var(--color-muted-text)" }}>
            No active filters
          </span>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────────────────────────────────────

export default function OrdersTable({
  orders = [],
  isLoading,
  isError,
  currentPage,
  setCurrentPage,
  totalPages = 1,
  totalRecords = 0,
}) {
  const isMobile = useIsMobile(640);
  const navigate = useNavigate();

  const [filterFrom, setFilterFrom] = useState("");
  const [filterTo, setFilterTo] = useState("");
  const [panelOpen, setPanelOpen] = useState(false);

  const [sort, setSort] = useState({ key: "id", asc: false });

  const methods = useForm({
    defaultValues: {
      filterId: "",
      filterStatus: "",
      filterCustomer: "",
    },
  });

  const { filterId, filterStatus, filterCustomer } = useWatch({
    control: methods.control,
  });

  // ── Normalize all incoming orders once ──
  const normalizedOrders = useMemo(() => orders.map(normalizeOrder), [orders]);

  function clearAllFilters() {
    methods.reset({ filterId: "", filterStatus: "", filterCustomer: "" });
    setFilterFrom("");
    setFilterTo("");
  }

  function handleSort(key) {
    setSort((prev) => ({
      key,
      asc: prev.key === key ? !prev.asc : true,
    }));
  }

  const activeFilters = [
    filterId && {
      label: `ID: ${filterId}`,
      clear: () => methods.setValue("filterId", ""),
    },
    filterStatus && {
      label: `Status: ${filterStatus}`,
      clear: () => methods.setValue("filterStatus", ""),
    },
    filterCustomer && {
      label: `Customer: ${filterCustomer}`,
      clear: () => methods.setValue("filterCustomer", ""),
    },
    filterFrom && {
      label: `From: ${filterFrom}`,
      clear: () => setFilterFrom(""),
    },
    filterTo && {
      label: `To: ${filterTo}`,
      clear: () => setFilterTo(""),
    },
  ].filter(Boolean);

  const filtered = useMemo(() => {
    return normalizedOrders.filter((o) => {
      if (filterId && !String(o.id).includes(filterId.trim())) return false;
      if (filterStatus && o.status !== filterStatus) return false;
      if (
        filterCustomer &&
        !o.customer?.toLowerCase().includes(filterCustomer.trim().toLowerCase())
      )
        return false;
      if (filterFrom && o.created?.slice(0, 10) < filterFrom) return false;
      if (filterTo && o.created?.slice(0, 10) > filterTo) return false;
      return true;
    });
  }, [
    normalizedOrders,
    filterId,
    filterStatus,
    filterCustomer,
    filterFrom,
    filterTo,
  ]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let va = a[sort.key];
      let vb = b[sort.key];
      if (typeof va === "string") {
        va = va.toLowerCase();
        vb = vb.toLowerCase();
      }
      return sort.asc ? (va > vb ? 1 : -1) : va < vb ? 1 : -1;
    });
  }, [filtered, sort]);

  const completeCount = filtered.filter(
    (o) =>
      o.status?.toLowerCase() === "complete" ||
      o.status?.toLowerCase() === "delivered" ||
      o.status?.toLowerCase() === "paymentreceived",
  ).length;

  const revenue = getTotalRevenue(filtered);
  const filterBtnActive = panelOpen || activeFilters.length > 0;

  return (
    <div
      style={{
        padding: isMobile ? "12px 0" : "16px 0",
        display: "flex",
        flexDirection: "column",
        gap: isMobile ? 12 : 16,
      }}
    >
      {/* STAT CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(3, 1fr)",
          gap: isMobile ? 8 : 12,
        }}
      >
        <StatCard
          label="Total Orders"
          value={totalRecords || filtered.length}
          sub="matching filters"
          icon={ShoppingBag}
          isMobile={isMobile}
        />
        <StatCard
          label="Complete"
          value={completeCount}
          sub="fulfilled orders"
          icon={CheckCircle2}
          isMobile={isMobile}
          valueColor="var(--color-primary)"
        />
        <div style={{ gridColumn: isMobile ? "1 / -1" : "auto" }}>
          <StatCard
            label="Revenue"
            value={`₹${revenue}`}
            sub="from filtered results"
            icon={Wallet}
            isMobile={isMobile}
          />
        </div>
      </div>

      {/* TABLE */}
      <div
        style={{
          background: "var(--color-white)",
          border: "1px solid var(--color-border)",
          borderRadius: isMobile ? 10 : 12,
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
          overflow: "hidden",
        }}
      >
        {/* TOOLBAR */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
            padding: isMobile ? "10px 12px" : "10px 16px",
            borderBottom: "1px solid var(--color-border)",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              flexWrap: "wrap",
              flex: 1,
              minWidth: 0,
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "var(--color-primary)",
                background:
                  "color-mix(in srgb, var(--color-primary) 10%, transparent)",
                border:
                  "1px solid color-mix(in srgb, var(--color-primary) 25%, transparent)",
                borderRadius: 999,
                padding: "2px 10px",
                whiteSpace: "nowrap",
              }}
            >
              {filtered.length} {filtered.length === 1 ? "record" : "records"}
            </span>

            {activeFilters.map((f) => (
              <FilterPill key={f.label} label={f.label} onRemove={f.clear} />
            ))}
          </div>

          <button
            onClick={() => setPanelOpen((v) => !v)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              height: 32,
              padding: "0 12px",
              borderRadius: 8,
              border: filterBtnActive
                ? "1px solid color-mix(in srgb, var(--color-primary) 40%, transparent)"
                : "1px solid var(--color-border)",
              background: filterBtnActive
                ? "color-mix(in srgb, var(--color-primary) 10%, transparent)"
                : "var(--color-white)",
              color: filterBtnActive
                ? "var(--color-primary)"
                : "var(--color-black)",
              fontSize: 12,
              fontWeight: 500,
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <SlidersHorizontal size={13} />
            {!isMobile && "Filters"}
            {activeFilters.length > 0 && (
              <span
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  background: "var(--color-primary)",
                  color: "#fff",
                  fontSize: 9,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {activeFilters.length}
              </span>
            )}
          </button>
        </div>

        {/* FILTER PANEL */}
        {panelOpen && (
          <FormProvider {...methods}>
            <FilterPanel
              isMobile={isMobile}
              filterFrom={filterFrom}
              filterTo={filterTo}
              setFilterFrom={setFilterFrom}
              setFilterTo={setFilterTo}
              activeFilters={activeFilters}
              onClearAll={clearAllFilters}
            />
          </FormProvider>
        )}

        {/* LOADING / ERROR / TABLE */}
        {isLoading ? (
          <div
            style={{
              padding: "40px 16px",
              textAlign: "center",
              fontSize: 14,
              color: "var(--color-muted-text)",
            }}
          >
            Loading orders...
          </div>
        ) : isError ? (
          <div
            style={{
              padding: "40px 16px",
              textAlign: "center",
              fontSize: 14,
              color: "red",
            }}
          >
            Failed to load orders
          </div>
        ) : isMobile ? (
          <div>
            {sorted.length === 0 ? (
              <div style={{ padding: "40px 16px", textAlign: "center" }}>
                <p
                  style={{
                    fontSize: 14,
                    color: "var(--color-muted-text)",
                    margin: 0,
                  }}
                >
                  No orders match your filters.
                </p>
              </div>
            ) : (
              sorted.map((order, i) => (
                <MobileOrderCard
                  key={`${order.id}-${i}`}
                  order={order}
                  onView={(o) =>
                    navigate(`/single-order-details/${order.id}`, {
                      state: { order },
                    })
                  }
                />
              ))
            )}
          </div>
        ) : (
          <div
            style={{
              width: "100%",
              overflowX: "auto",
              WebkitOverflowScrolling: "touch",
            }}
          >
            <table
              style={{
                width: "100%",
                minWidth: 640,
                borderCollapse: "collapse",
                fontSize: 14,
              }}
            >
              <thead>
                <tr>
                  <SortableHeader
                    label="Order ID"
                    sortKey="id"
                    currentSort={sort}
                    onSort={handleSort}
                  />
                  <SortableHeader
                    label="Status"
                    sortKey="status"
                    currentSort={sort}
                    onSort={handleSort}
                  />
                  <SortableHeader
                    label="Customer"
                    sortKey="customer"
                    currentSort={sort}
                    onSort={handleSort}
                  />
                  <SortableHeader
                    label="Created On"
                    sortKey="created"
                    currentSort={sort}
                    onSort={handleSort}
                  />
                  <SortableHeader
                    label="Order Total"
                    sortKey="total"
                    currentSort={sort}
                    onSort={handleSort}
                  />
                  <th
                    style={{
                      padding: "12px 14px",
                      textAlign: "center",
                      fontSize: 10,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "var(--color-black)",
                      background: "var(--color-gray)",
                      borderBottom: "1px solid var(--color-border)",
                    }}
                  >
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {sorted.map((order, i) => (
                  <tr
                    key={`${order.id}-${i}`}
                    style={{ borderBottom: "1px solid var(--color-border)" }}
                  >
                    <td
                      style={{
                        padding: "12px 14px",
                        whiteSpace: "nowrap",
                        fontWeight: 600,
                        color: "var(--color-primary)",
                      }}
                    >
                      #{order.id}
                    </td>
                    <td style={{ padding: "12px 14px" }}>
                      <StatusBadge status={order.status} />
                    </td>
                    <td style={{ padding: "12px 14px" }}>
                      <CustomerCell name={order.customer} />
                    </td>
                    <td
                      style={{
                        padding: "12px 14px",
                        whiteSpace: "nowrap",
                        fontSize: 12,
                        color: "var(--color-muted-text)",
                      }}
                    >
                      {formatDate(order.created)}
                    </td>
                    <td
                      style={{
                        padding: "12px 14px",
                        whiteSpace: "nowrap",
                        fontWeight: 700,
                        color: "var(--color-black)",
                      }}
                    >
                      {order.totalString ||
                        `₹ ${Number(order.total || 0).toFixed(2)}`}
                    </td>
                    <td style={{ padding: "12px 14px", textAlign: "center" }}>
                      <button
                        title="View order"
                        onClick={() =>
                          navigate(`/single-order-details/${order.id}`, {
                            state: { order },
                          })
                        }
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 32,
                          height: 32,
                          borderRadius: 8,
                          border: "1px solid transparent",
                          background: "transparent",
                          color: "var(--color-muted-text)",
                          cursor: "pointer",
                        }}
                      >
                        <EyeIcon size={16} />
                      </button>
                    </td>
                  </tr>
                ))}

                {sorted.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      style={{ padding: "48px 16px", textAlign: "center" }}
                    >
                      No orders found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* PAGINATION */}
        <div style={{ borderTop: "1px solid var(--color-border)" }}>
          <Pagination
            page={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            show={totalPages > 1}
          />
        </div>
      </div>
    </div>
  );
}
