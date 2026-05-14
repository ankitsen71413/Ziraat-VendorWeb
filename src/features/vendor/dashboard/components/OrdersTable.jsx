


import { useState, useMemo, useEffect } from "react";
import {
    EyeIcon,
    SlidersHorizontal,
    X,
    Calendar,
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
} from "lucide-react";
import Pagination from "../../products/components/Pagination";
import { useNavigate } from "react-router-dom";

// ─────────────────────────────────────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────────────────────────────────────

const PER_PAGE = 10;

const ORDERS = [
    { id: 508, status: "Shipped",   customer: "Sameer Ahmad", created: "2026-05-08T10:13:43", total: 1.0 },
    { id: 507, status: "Delivered", customer: "Ahmad",        created: "2026-05-08T10:11:25", total: 1.0 },
    { id: 506, status: "Onhold",    customer: "umar",         created: "2026-05-08T10:07:54", total: 1.0 },
    { id: 505, status: "New",       customer: "Waqas",        created: "2026-05-07T12:52:25", total: 1.0 },
    { id: 504, status: "Canceled",  customer: "Ahmad",        created: "2026-05-07T12:41:40", total: 1.0 },
    { id: 503, status: "New",       customer: "Sameer",       created: "2026-05-07T12:37:38", total: 40.0 },
    { id: 502, status: "Shipped",   customer: "Aalim",        created: "2026-05-06T09:15:00", total: 25.0 },
    { id: 501, status: "Delivered", customer: "Ali",          created: "2026-05-06T08:30:00", total: 12.5 },
    { id: 500, status: "Onhold",    customer: "Khan",         created: "2026-05-05T14:20:00", total: 99.99 },
    { id: 499, status: "Shipped",   customer: "Sara Malik",   created: "2026-05-05T11:00:00", total: 5.0 },
    { id: 503, status: "New",       customer: "Sameer",       created: "2026-05-07T12:37:38", total: 40.0 },
    { id: 502, status: "Shipped",   customer: "Aalim",        created: "2026-05-06T09:15:00", total: 25.0 },
    { id: 501, status: "Delivered", customer: "Ali",          created: "2026-05-06T08:30:00", total: 12.5 },
    { id: 500, status: "Onhold",    customer: "Khan",         created: "2026-05-05T14:20:00", total: 99.99 },
    { id: 499, status: "Shipped",   customer: "Sara Malik",   created: "2026-05-05T11:00:00", total: 5.0 },
];

// ─────────────────────────────────────────────────────────────────────────────
// Hook: detect mobile
// ─────────────────────────────────────────────────────────────────────────────

function useIsMobile(breakpoint = 640) {
    const [isMobile, setIsMobile] = useState(() => window.innerWidth < breakpoint);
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

function formatDate(iso) {
    const d = new Date(iso);
    return (
        d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) +
        " " +
        d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit", hour12: true })
    );
}

function getTotalRevenue(orders) {
    return orders.reduce((sum, o) => sum + o.total, 0).toFixed(2);
}

// ─────────────────────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────────────────────

function FilterPill({ label, onRemove }) {
    return (
        <span style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            fontSize: 11,
            fontWeight: 600,
            color: "var(--color-primary)",
            background: "color-mix(in srgb, var(--color-primary) 10%, transparent)",
            border: "1px solid color-mix(in srgb, var(--color-primary) 30%, transparent)",
            borderRadius: 999,
            paddingLeft: 10,
            paddingRight: 6,
            paddingTop: 2,
            paddingBottom: 2,
        }}>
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

function DateField({ label, inputId, value, onChange }) {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1, minWidth: 0 }}>
            <label htmlFor={inputId} style={{
                fontSize: 10,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "var(--color-primary)",
            }}>
                {label}
            </label>
            <div style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid var(--color-border)",
                borderRadius: 8,
                overflow: "hidden",
                background: "var(--color-white)",
            }}>
                <input
                    id={inputId}
                    type="date"
                    value={value}
                    onChange={onChange}
                    style={{
                        flex: 1,
                        minWidth: 0,
                        height: 36,
                        paddingLeft: 8,
                        paddingRight: 4,
                        fontSize: 12,
                        color: "var(--color-black)",
                        background: "transparent",
                        border: "none",
                        outline: "none",
                    }}
                />
                <button
                    type="button"
                    onClick={() => document.getElementById(inputId)?.showPicker?.()}
                    aria-label={`Pick ${label} date`}
                    style={{
                        width: 36,
                        height: 36,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "var(--color-primary)",
                        color: "#fff",
                        border: "none",
                        cursor: "pointer",
                        flexShrink: 0,
                    }}
                >
                    <Calendar size={13} />
                </button>
            </div>
        </div>
    );
}

function getStatusConfig(status) {
    switch (status?.toLowerCase()) {
        case "complete":
        case "delivered":
            return {
                Icon: CheckCircle2,
                style: {
                    background: "color-mix(in srgb, var(--color-primary) 10%, transparent)",
                    color: "var(--color-primary)",
                    border: "1px solid color-mix(in srgb, var(--color-primary) 20%, transparent)",
                },
            };
        case "shipped":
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
        case "delayed":
            return {
                Icon: AlertTriangle,
                style: {
                    background: "color-mix(in srgb, var(--color-secondary) 10%, transparent)",
                    color: "var(--color-secondary)",
                    border: "1px solid color-mix(in srgb, var(--color-secondary) 20%, transparent)",
                },
            };
        case "cancelled":
        case "canceled":
            return {
                Icon: XCircle,
                style: {
                    background: "color-mix(in srgb, var(--color-secondary) 10%, transparent)",
                    color: "var(--color-secondary)",
                    border: "1px solid color-mix(in srgb, var(--color-secondary) 20%, transparent)",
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
    return (
        <span style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            borderRadius: 999,
            padding: "5px 10px",
            fontSize: 11,
            fontWeight: 600,
            whiteSpace: "nowrap",
            ...style,
        }}>
            <Icon size={13} strokeWidth={2.2} />
            {status}
        </span>
    );
}

function CustomerCell({ name }) {
    return (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ color: "var(--color-black)", whiteSpace: "nowrap" }}>{name}</span>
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
                <Icon size={10} style={{ opacity: isActive ? 1 : 0.35, flexShrink: 0 }} />
            </span>
        </th>
    );
}

function StatCard({ label, value, sub, icon: Icon, valueColor, isMobile }) {
    return (
        <div style={{
            position: "relative",
            overflow: "hidden",
            borderRadius: isMobile ? 16 : 24,
            border: "1px solid var(--color-border)",
            background: "var(--color-white)",
            padding: isMobile ? 16 : 20,
            boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
        }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                <div style={{ minWidth: 0 }}>
                    <p style={{
                        fontSize: 10,
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.15em",
                        color: "var(--color-muted-text)",
                        margin: 0,
                    }}>
                        {label}
                    </p>
                    <h3 style={{
                        margin: "10px 0 0 0",
                        fontSize: isMobile ? 24 : 30,
                        lineHeight: 1,
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                        color: valueColor || "var(--color-black)",
                    }}>
                        {value}
                    </h3>
                    <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 6 }}>
                        <div style={{
                            width: 5,
                            height: 5,
                            borderRadius: "50%",
                            background: "var(--color-primary)",
                            opacity: 0.7,
                            flexShrink: 0,
                        }} />
                        <p style={{ fontSize: 11, color: "var(--color-muted-text)", margin: 0 }}>{sub}</p>
                    </div>
                </div>
                {Icon && (
                    <div style={{
                        flexShrink: 0,
                        width: isMobile ? 44 : 56,
                        height: isMobile ? 44 : 56,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: isMobile ? 14 : 20,
                        background: "linear-gradient(135deg, color-mix(in srgb, var(--color-primary) 15%, transparent), color-mix(in srgb, var(--color-primary) 5%, transparent))",
                    }}>
                        <Icon size={isMobile ? 20 : 24} style={{ color: "var(--color-primary)" }} />
                    </div>
                )}
            </div>
        </div>
    );
}

// Mobile card view for a single order row
function MobileOrderCard({ order, onView }) {
    const [hovered, setHovered] = useState(false);
    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                padding: "14px 16px",
                borderBottom: "1px solid var(--color-border)",
                background: hovered ? "color-mix(in srgb, var(--color-gray) 60%, transparent)" : "var(--color-white)",
                transition: "background 0.15s",
            }}
        >
            {/* Top row: ID + status + action */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontWeight: 700, fontSize: 13, color: "var(--color-primary)" }}>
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
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = "color-mix(in srgb, var(--color-primary) 10%, transparent)";
                        e.currentTarget.style.borderColor = "color-mix(in srgb, var(--color-primary) 25%, transparent)";
                        e.currentTarget.style.color = "var(--color-primary)";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = "transparent";
                        e.currentTarget.style.borderColor = "var(--color-border)";
                        e.currentTarget.style.color = "var(--color-muted-text)";
                    }}
                >
                    <EyeIcon size={15} />
                </button>
            </div>

            {/* Bottom row: customer + date + total */}
            <div style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "6px 12px",
            }}>
                <div>
                    <p style={{ fontSize: 10, color: "var(--color-muted-text)", margin: "0 0 2px 0", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>Customer</p>
                    <p style={{ fontSize: 13, color: "var(--color-black)", margin: 0, fontWeight: 500 }}>{order.customer}</p>
                </div>
                <div>
                    <p style={{ fontSize: 10, color: "var(--color-muted-text)", margin: "0 0 2px 0", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>Total</p>
                    <p style={{ fontSize: 13, color: "var(--color-black)", margin: 0, fontWeight: 700 }}>${order.total.toFixed(2)}</p>
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                    <p style={{ fontSize: 10, color: "var(--color-muted-text)", margin: "0 0 2px 0", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>Created</p>
                    <p style={{ fontSize: 11, color: "var(--color-muted-text)", margin: 0 }}>{formatDate(order.created)}</p>
                </div>
            </div>
        </div>
    );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────────────────────────────────────

export default function OrdersTable() {
    const isMobile = useIsMobile(640);

    const [filterId,       setFilterId]       = useState("");
    const [filterStatus,   setFilterStatus]   = useState("");
    const [filterCustomer, setFilterCustomer] = useState("");
    const [filterFrom,     setFilterFrom]     = useState("");
    const [filterTo,       setFilterTo]       = useState("");
    const [currentPage,    setCurrentPage]    = useState(1);
    const [panelOpen,      setPanelOpen]      = useState(false);
    const [sort,           setSort]           = useState({ key: "id", asc: false });

    const navigate = useNavigate();

    function resetPage() { setCurrentPage(1); }

    function onFilter(setter) {
        return (e) => { setter(e.target.value); resetPage(); };
    }

    function clearAllFilters() {
        setFilterId(""); setFilterStatus(""); setFilterCustomer("");
        setFilterFrom(""); setFilterTo(""); resetPage();
    }

    function handleSort(key) {
        setSort((prev) => ({ key, asc: prev.key === key ? !prev.asc : true }));
    }

    const activeFilters = [
        filterId       && { label: `ID: ${filterId}`,             clear: () => { setFilterId("");       resetPage(); } },
        filterStatus   && { label: `Status: ${filterStatus}`,     clear: () => { setFilterStatus("");   resetPage(); } },
        filterCustomer && { label: `Customer: ${filterCustomer}`, clear: () => { setFilterCustomer(""); resetPage(); } },
        filterFrom     && { label: `From: ${filterFrom}`,         clear: () => { setFilterFrom("");     resetPage(); } },
        filterTo       && { label: `To: ${filterTo}`,             clear: () => { setFilterTo("");       resetPage(); } },
    ].filter(Boolean);

    const filtered = useMemo(() => {
        return ORDERS.filter((o) => {
            if (filterId       && !String(o.id).includes(filterId.trim()))                                 return false;
            if (filterStatus   && o.status !== filterStatus)                                               return false;
            if (filterCustomer && !o.customer.toLowerCase().includes(filterCustomer.trim().toLowerCase())) return false;
            if (filterFrom     && o.created.slice(0, 10) < filterFrom)                                    return false;
            if (filterTo       && o.created.slice(0, 10) > filterTo)                                      return false;
            return true;
        });
    }, [filterId, filterStatus, filterCustomer, filterFrom, filterTo]);

    const sorted = useMemo(() => {
        return [...filtered].sort((a, b) => {
            let va = a[sort.key], vb = b[sort.key];
            if (typeof va === "string") { va = va.toLowerCase(); vb = vb.toLowerCase(); }
            return sort.asc ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1);
        });
    }, [filtered, sort]);

    const totalPages      = Math.max(1, Math.ceil(sorted.length / PER_PAGE));
    const page            = Math.min(currentPage, totalPages);
    const pageRows        = sorted.slice((page - 1) * PER_PAGE, page * PER_PAGE);
    const completeCount   = filtered.filter((o) => o.status === "Complete").length;
    const revenue         = getTotalRevenue(filtered);
    const filterBtnActive = panelOpen || activeFilters.length > 0;

    const inputStyle = {
        width: "100%",
        height: 36,
        borderRadius: 8,
        border: "1px solid var(--color-border)",
        background: "var(--color-white)",
        paddingLeft: 12,
        paddingRight: 12,
        fontSize: 12,
        color: "var(--color-black)",
        outline: "none",
        boxSizing: "border-box",
    };

    const labelStyle = {
        display: "block",
        marginBottom: 4,
        fontSize: 10,
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: "0.1em",
        color: "var(--color-primary)",
    };

    return (
        <div style={{ padding: isMobile ? "12px 0" : "16px 0", display: "flex", flexDirection: "column", gap: isMobile ? 12 : 16 }}>

            {/* ── STAT CARDS ── */}
            <div style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(3, 1fr)",
                gap: isMobile ? 8 : 12,
            }}>
                <StatCard label="Total Orders" value={filtered.length} sub="matching filters"      icon={ShoppingBag}  isMobile={isMobile} />
                <StatCard label="Complete"     value={completeCount}   sub="fulfilled orders"      icon={CheckCircle2} isMobile={isMobile} valueColor="var(--color-primary)" />
                <div style={{ gridColumn: isMobile ? "1 / -1" : "auto" }}>
                    <StatCard label="Revenue" value={`$${revenue}`} sub="from filtered results" icon={Wallet} isMobile={isMobile} />
                </div>
            </div>

            {/* ── TABLE CARD ── */}
            <div style={{
                background: "var(--color-white)",
                border: "1px solid var(--color-border)",
                borderRadius: isMobile ? 10 : 12,
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                overflow: "hidden",
            }}>

                {/* TOOLBAR */}
                <div style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                    padding: isMobile ? "10px 12px" : "10px 16px",
                    borderBottom: "1px solid var(--color-border)",
                    flexWrap: "wrap",
                }}>
                    {/* Left: count badge + pills */}
                    <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", flex: 1, minWidth: 0 }}>
                        <span style={{
                            fontSize: 11,
                            fontWeight: 700,
                            color: "var(--color-primary)",
                            background: "color-mix(in srgb, var(--color-primary) 10%, transparent)",
                            border: "1px solid color-mix(in srgb, var(--color-primary) 25%, transparent)",
                            borderRadius: 999,
                            padding: "2px 10px",
                            whiteSpace: "nowrap",
                        }}>
                            {filtered.length} {filtered.length === 1 ? "record" : "records"}
                        </span>
                        {activeFilters.map((f) => (
                            <FilterPill key={f.label} label={f.label} onRemove={f.clear} />
                        ))}
                    </div>

                    {/* Right: filter button */}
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
                            color: filterBtnActive ? "var(--color-primary)" : "var(--color-black)",
                            fontSize: 12,
                            fontWeight: 500,
                            cursor: "pointer",
                            flexShrink: 0,
                        }}
                    >
                        <SlidersHorizontal size={13} />
                        {!isMobile && "Filters"}
                        {activeFilters.length > 0 && (
                            <span style={{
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
                            }}>
                                {activeFilters.length}
                            </span>
                        )}
                    </button>
                </div>

                {/* FILTER PANEL */}
                {panelOpen && (
                    <div style={{
                        padding: isMobile ? "12px" : "16px",
                        borderBottom: "1px solid var(--color-border)",
                        background: "color-mix(in srgb, var(--color-gray) 40%, transparent)",
                    }}>
                        <div style={{
                            display: "grid",
                            gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(auto-fit, minmax(160px, 1fr))",
                            gap: isMobile ? 10 : 12,
                        }}>

                            {/* Order ID */}
                            <div>
                                <label style={labelStyle}>Order ID</label>
                                <input
                                    type="text"
                                    value={filterId}
                                    onChange={onFilter(setFilterId)}
                                    placeholder="e.g. 508"
                                    style={inputStyle}
                                />
                            </div>

                            {/* Status */}
                            <div>
                                <label style={labelStyle}>Status</label>
                                <select value={filterStatus} onChange={onFilter(setFilterStatus)} style={inputStyle}>
                                    <option value="">All statuses</option>
                                    <option value="Complete">Complete</option>
                                    <option value="New">New</option>
                                </select>
                            </div>

                            {/* Customer — full width on mobile */}
                            <div style={{ gridColumn: isMobile ? "1 / -1" : "auto" }}>
                                <label style={labelStyle}>Customer</label>
                                <input
                                    type="text"
                                    value={filterCustomer}
                                    onChange={onFilter(setFilterCustomer)}
                                    placeholder="Search name"
                                    style={inputStyle}
                                />
                            </div>

                            {/* Date range — full width on mobile */}
                            <div style={{ display: "flex", gap: 8, gridColumn: isMobile ? "1 / -1" : "auto", minWidth: 0 }}>
                                <DateField label="From" inputId="date-from" value={filterFrom} onChange={onFilter(setFilterFrom)} />
                                <DateField label="To"   inputId="date-to"   value={filterTo}   onChange={onFilter(setFilterTo)} />
                            </div>
                        </div>

                        {activeFilters.length > 0 && (
                            <div style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                marginTop: 12,
                                paddingTop: 12,
                                borderTop: "1px solid var(--color-border)",
                                flexWrap: "wrap",
                                gap: 6,
                            }}>
                                <button
                                    onClick={clearAllFilters}
                                    style={{
                                        fontSize: 12,
                                        color: "var(--color-muted-text)",
                                        background: "none",
                                        border: "none",
                                        cursor: "pointer",
                                        textDecoration: "underline",
                                        textUnderlineOffset: 2,
                                        padding: 0,
                                    }}
                                >
                                    Clear all filters
                                </button>
                                <span style={{ fontSize: 12, color: "var(--color-muted-text)" }}>
                                    {activeFilters.length} filter{activeFilters.length > 1 ? "s" : ""} active
                                </span>
                            </div>
                        )}
                    </div>
                )}

                {/* ── MOBILE: card list ── */}
                {isMobile ? (
                    <div>
                        {pageRows.length === 0 ? (
                            <div style={{ padding: "40px 16px", textAlign: "center" }}>
                                <p style={{ fontSize: 14, color: "var(--color-muted-text)", margin: 0 }}>No orders match your filters.</p>
                                <button
                                    onClick={clearAllFilters}
                                    style={{
                                        marginTop: 8,
                                        fontSize: 12,
                                        color: "var(--color-primary)",
                                        background: "none",
                                        border: "none",
                                        cursor: "pointer",
                                        textDecoration: "underline",
                                        textUnderlineOffset: 2,
                                        padding: 0,
                                    }}
                                >
                                    Clear all filters
                                </button>
                            </div>
                        ) : (
                            pageRows.map((order) => (
                                <MobileOrderCard
                                    key={order.id}
                                    order={order}
                                    onView={(o) => navigate("/singleorders-details", { state: { order: o } })}
                                />
                            ))
                        )}
                    </div>
                ) : (
                    /* ── DESKTOP: scrollable table ── */
                    <div style={{
                        width: "100%",
                        overflowX: "auto",
                        WebkitOverflowScrolling: "touch",
                    }}>
                        <table style={{ width: "100%", minWidth: 640, borderCollapse: "collapse", fontSize: 14 }}>
                            <thead>
                                <tr>
                                    <SortableHeader label="Order ID"    sortKey="id"       currentSort={sort} onSort={handleSort} />
                                    <SortableHeader label="Status"      sortKey="status"   currentSort={sort} onSort={handleSort} />
                                    <SortableHeader label="Customer"    sortKey="customer" currentSort={sort} onSort={handleSort} />
                                    <SortableHeader label="Created On"  sortKey="created"  currentSort={sort} onSort={handleSort} />
                                    <SortableHeader label="Order Total" sortKey="total"    currentSort={sort} onSort={handleSort} />
                                    <th style={{
                                        padding: "12px 14px",
                                        textAlign: "center",
                                        fontSize: 10,
                                        fontWeight: 700,
                                        textTransform: "uppercase",
                                        letterSpacing: "0.08em",
                                        color: "var(--color-black)",
                                        background: "var(--color-gray)",
                                        borderBottom: "1px solid var(--color-border)",
                                        whiteSpace: "nowrap",
                                    }}>
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {pageRows.map((order) => (
                                    <tr
                                        key={order.id}
                                        style={{ borderBottom: "1px solid var(--color-border)" }}
                                        onMouseEnter={(e) => e.currentTarget.style.background = "color-mix(in srgb, var(--color-gray) 60%, transparent)"}
                                        onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                                    >
                                        <td style={{ padding: "12px 14px", whiteSpace: "nowrap", fontWeight: 600, color: "var(--color-primary)" }}>
                                            #{order.id}
                                        </td>
                                        <td style={{ padding: "12px 14px", whiteSpace: "nowrap" }}>
                                            <StatusBadge status={order.status} />
                                        </td>
                                        <td style={{ padding: "12px 14px", whiteSpace: "nowrap" }}>
                                            <CustomerCell name={order.customer} />
                                        </td>
                                        <td style={{ padding: "12px 14px", whiteSpace: "nowrap", fontSize: 12, color: "var(--color-muted-text)" }}>
                                            {formatDate(order.created)}
                                        </td>
                                        <td style={{ padding: "12px 14px", whiteSpace: "nowrap", fontWeight: 700, color: "var(--color-black)" }}>
                                            ${order.total.toFixed(2)}
                                        </td>
                                        <td style={{ padding: "12px 14px", textAlign: "center", whiteSpace: "nowrap" }}>
                                            <button
                                                title="View order"
                                                onClick={() => navigate("/singleorders-details", { state: { order } })}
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
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.background = "color-mix(in srgb, var(--color-primary) 10%, transparent)";
                                                    e.currentTarget.style.borderColor = "color-mix(in srgb, var(--color-primary) 25%, transparent)";
                                                    e.currentTarget.style.color = "var(--color-primary)";
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.background = "transparent";
                                                    e.currentTarget.style.borderColor = "transparent";
                                                    e.currentTarget.style.color = "var(--color-muted-text)";
                                                }}
                                            >
                                                <EyeIcon size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}

                                {pageRows.length === 0 && (
                                    <tr>
                                        <td colSpan={6} style={{ padding: "48px 16px", textAlign: "center" }}>
                                            <p style={{ fontSize: 14, color: "var(--color-muted-text)", margin: 0 }}>No orders match your filters.</p>
                                            <button
                                                onClick={clearAllFilters}
                                                style={{
                                                    marginTop: 8,
                                                    fontSize: 12,
                                                    color: "var(--color-primary)",
                                                    background: "none",
                                                    border: "none",
                                                    cursor: "pointer",
                                                    textDecoration: "underline",
                                                    textUnderlineOffset: 2,
                                                    padding: 0,
                                                }}
                                            >
                                                Clear all filters
                                            </button>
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
                        page={page}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                        show={sorted.length > 0}
                    />
                </div>

            </div>
        </div>
    );
}