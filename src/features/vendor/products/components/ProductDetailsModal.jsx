import { useState } from "react";
import Modal from "@/components/shared/Modal";
import {
  Package,
  Hash,
  Calendar,
  IndianRupee,
  Boxes,
  Percent,
  CreditCard,
  ChevronDown,
} from "lucide-react";

export default function ProductDetailsModal({ open, product, onClose }) {
  if (!product) return null;

  const [collapsed, setCollapsed] = useState({});
  const toggle = (key) =>
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));

  // STATUS BADGE (using your theme)
  const Badge = ({ value }) => (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium"
      style={{
        background: value ? "rgba(45,107,6,0.1)" : "rgba(244,67,54,0.1)",
        color: value ? "var(--color-primary)" : "var(--color-error)",
        border: "1px solid var(--color-border)",
      }}
    >
      <span
        style={{
          width: "6px",
          height: "6px",
          borderRadius: "999px",
          background: value ? "var(--color-primary)" : "var(--color-error)",
        }}
      />
      {value ? "Active" : "Inactive"}
    </span>
  );

  // CLEAN ROW (NO FIELD/VALUE HEADER)
  const Row = ({ label, value, index, mono = false }) => (
    <div
      className="flex justify-between items-center px-4 py-3 border-b last:border-b-0"
      style={{
        borderColor: "var(--color-border)",
        background:
          index % 2 === 0 ? "var(--color-white)" : "var(--color-muted)",
      }}
    >
      {/* label */}
      <span
        style={{
          fontSize: "12px",
          fontWeight: 500,
        }}
      >
        {label}
      </span>

      {/* value */}
      <span
        style={{
          fontSize: "14px",
          fontWeight: 500,
          color: "var(--color-black)",
        }}
      >
        {value ?? "—"}
      </span>
    </div>
  );

  // SECTION (CLEAN + PROFESSIONAL)
  const Section = ({ title, icon, children, sectionKey }) => {
    const isCollapsed = collapsed[sectionKey];

    return (
      <div
        style={{
          border: "1px solid var(--color-border)",
          borderRadius: "12px",
          overflow: "hidden",
          background: "var(--color-white)",
          boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
        }}
      >
        {/* HEADER */}
        <button
          onClick={() => toggle(sectionKey)}
          className="w-full flex items-center justify-between px-4 py-3 transition"
          style={{
            background: "var(--color-muted)",
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <span className="flex items-center gap-2 text-sm font-semibold">
            <span className="text-[var(--color-secondary)] opacity-80">
              {icon}
            </span>
            {title}
          </span>

          <ChevronDown
            size={16}
            style={{
              transform: isCollapsed ? "rotate(-90deg)" : "rotate(0deg)",
              transition: "0.2s",
              color: "var(--color-secondary)",
            }}
          />
        </button>

        {!isCollapsed && <div>{children}</div>}
      </div>
    );
  };

  return (
    <Modal open={open} onClose={onClose} title="Product Details">
      <div className="flex flex-col max-h-[75vh]">
        {/* SCROLL AREA */}
        <div className="overflow-y-auto flex-1 space-y-4 pr-1">
          {/* BASIC */}
          <Section
            title="Basic Details"
            icon={<Package size={16} />}
            sectionKey="basic"
          >
            <Row index={0} label="Product Name" value={product.productName} />
            <Row
              index={1}
              label="Batch Number"
              value={product.batchNumber}
              mono
            />
            <Row
              index={2}
              label="Manufacturing Date"
              value={new Date(product.manufacturingDate).toLocaleDateString(
                "en-IN",
              )}
            />
            <Row
              index={3}
              label="MRP"
              value={`₹ ${product.maximumRetailPrice}`}
            />
            <Row
              index={4}
              label="Stock"
              value={`${product.stockQuantity} units`}
            />
            <Row
              index={5}
              label="Status"
              value={<Badge value={product.isActive} />}
            />
          </Section>

          {/* PRICING */}
          <Section
            title="Pricing Details"
            icon={<IndianRupee size={16} />}
            sectionKey="pricing"
          >
            <Row index={0} label="Tax Rate" value={`${product.taxRate}%`} />
            <Row
              index={1}
              label="Assigned Price"
              value={`₹ ${product.assignedPrice}`}
            />
            {/* <Row index={2} label="Original Price" value={`₹ ${product.originalPrice}`} /> */}
            <Row
              index={3}
              label="Discount Price"
              value={<span>₹ {product.discountPrice}</span>}
            />
            <Row
              index={4}
              label="Net Sale Price"
              value={
                <span
                  style={{ color: "var(--color-primary)", fontWeight: 600 }}
                >
                  ₹ {product.netSalePriceForZiraat}
                </span>
              }
            />
            <Row
              index={5}
              label="Creditor Price"
              value={
                product.salePriceForCreditor
                  ? `₹ ${product.salePriceForCreditor}`
                  : "N/A"
              }
            />
          </Section>

          {/* CREDIT */}
          <Section
            title="Credit Details"
            icon={<CreditCard size={16} />}
            sectionKey="credit"
          >
            <Row
              index={0}
              label="Credit %"
              value={
                product.isAvailableForCreditBuyers
                  ? `${product.creditSaleHikePercentage}%`
                  : "N/A"
              }
            />

            <Row
              index={1}
              label="Available for Credit"
              value={<Badge value={product.isAvailableForCreditBuyers} />}
            />
          </Section>

          {/* META */}
          <Section
            title="Additional Info"
            icon={<Calendar size={16} />}
            sectionKey="meta"
          >
            <Row
              index={0}
              label="Created On"
              value={new Date(product.createdOn).toLocaleDateString("en-IN")}
            />
          </Section>
        </div>
      </div>
    </Modal>
  );
}
