import Modal from "@/components/shared/Modal";

export default function ProductDetailsModal({
  open,
  product,
  onClose,
}) {
  if (!product) return null;

  // ================= ITEM =================
  const Item = ({ label, value, highlight }) => (
    <div
      className="flex flex-col gap-1 p-3 rounded-xl"
      style={{
        background: "var(--color-muted)",
        border: "1px solid var(--color-border)",
      }}
    >
      <span
        style={{
          fontSize: "11px",
          color: "var(--color-muted-text)",
        }}
      >
        {label}
      </span>

      <span
        style={{
          fontSize: "14px",
          fontWeight: 500,
          color: highlight
            ? "var(--color-primary)"
            : "var(--color-black)",
          wordBreak: "break-word",
          lineHeight: "1.3",
        }}
      >
        {value ?? "—"}
      </span>
    </div>
  );

  // ================= SECTION =================
  const Section = ({ title, children }) => (
    <div
      style={{
        border: "1px solid var(--color-border)",
        borderRadius: "16px",
        padding: "16px",
        background: "var(--color-white)",
      }}
    >
      <h3
        style={{
          fontSize: "13px",
          fontWeight: 600,
          color: "var(--color-black)",
          marginBottom: "12px",
        }}
      >
        {title}
      </h3>

      {/* FIXED RESPONSIVE GRID */}
      <div
        className="
          grid
          grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
        "
        style={{ gap: "12px" }}
      >
        {children}
      </div>
    </div>
  );

  // ================= BADGE =================
  const Badge = ({ value }) => (
    <span
      style={{
        padding: "4px 10px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: 500,
        background: value
          ? "rgba(45,107,6,0.1)"
          : "rgba(244,67,54,0.1)",
        color: value
          ? "var(--color-primary)"
          : "var(--color-error)",
        width: "fit-content",
      }}
    >
      {value ? "Yes" : "No"}
    </span>
  );

  return (
    <Modal open={open} onClose={onClose} title="Product Details">
      {/* Responsive wrapper */}
      <div className="space-y-4 px-2 sm:px-0">

        {/* ================= PRICING ================= */}
        <Section title="Pricing Details">
          <Item label="Tax Rate" value={`${product.taxRate}%`} />

          <Item
            label="Assigned Price"
            value={`₹${product.assignedPrice}`}
            highlight
          />

          <Item
            label="Original Price"
            value={`₹${product.originalPrice}`}
          />

          <Item
            label="Discount Price"
            value={`₹${product.discountPrice}`}
            highlight
          />

          <Item
            label="Net Sale Price"
            value={`₹${product.netSalePriceForZiraat}`}
            highlight
          />

          <Item
            label="Sale Price For Creditor"
            value={
              product.salePriceForCreditor
                ? `₹${product.salePriceForCreditor}`
                : "N/A"
            }
          />
        </Section>

        {/* ================= CREDIT ================= */}
        <Section title="Credit Details">
          <Item
            label="Credit %"
            value={`${product.creditSaleHikePercentage}%`}
          />

          <div
            className="flex flex-col gap-1 p-3 rounded-xl"
            style={{
              background: "var(--color-muted)",
              border: "1px solid var(--color-border)",
            }}
          >
            <span
              style={{
                fontSize: "11px",
                color: "var(--color-muted-text)",
              }}
            >
              Available For Credit Buyers
            </span>

            <Badge value={product.isAvailableForCreditBuyers} />
          </div>
        </Section>

        {/* ================= META ================= */}
        <Section title="Additional Info">
          <Item
            label="Created On"
            value={new Date(product.createdOn).toLocaleDateString()}
          />
        </Section>

      </div>
    </Modal>
  );
}