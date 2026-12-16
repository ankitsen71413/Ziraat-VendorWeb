import Modal from "@/components/shared/Modal";
import { Layers, Package } from "lucide-react";
import { BreakdownRow } from "../components/BreakdownRow";

const formatDate = (d) => (d ? new Date(d).toLocaleDateString() : "—");
const money = (n) => `₹ ${Number(n ?? 0).toFixed(2)}`;

function VariationBreakdown({ variation }) {
  const sizeLabel = variation.optionCombinations?.[0]?.value ?? variation.name;

  return (
    <div
      className="rounded-xl border p-4 space-y-0"
      style={{
        borderColor: "var(--color-border)",
        backgroundColor: "var(--color-muted)",
      }}
    >
      <div className="flex items-center justify-between pb-2">
        <span
          className="text-xs font-semibold px-2 py-1 rounded-full"
          style={{
            backgroundColor: "var(--color-primary-light)",
            color: "var(--color-primary)",
          }}
        >
          {sizeLabel}
        </span>
        <span
          className="text-xs font-medium"
          style={{ color: "var(--color-muted-text)" }}
        >
          Stock: {variation.stockQuantity}
        </span>
      </div>

      <div
        className="flex flex-wrap gap-x-4 gap-y-1 text-xs pb-3 mb-2 border-b"
        style={{
          borderColor: "var(--color-border)",
          color: "var(--color-muted-text)",
        }}
      >
        <span>Batch: <strong style={{ color: "var(--color-black)" }}>{variation.batchNumber || "—"}</strong></span>
        <span>MFG: <strong style={{ color: "var(--color-black)" }}>{formatDate(variation.manufacturingDate)}</strong></span>
        <span>Expiry: <strong style={{ color: "var(--color-black)" }}>{formatDate(variation.expiryDate)}</strong></span>
      </div>

      <BreakdownRow label="M.R.P" value={money(variation.maximumRetailPrice)} />
      <BreakdownRow label="Sale Price" value={money(variation.assignedPrice)} />
      <BreakdownRow
        label={`Tax (${variation.taxRate}%)`}
        value={`+ ${money(
          (Number(variation.assignedPrice) * Number(variation.taxRate)) / 100,
        )}`}
        muted
      />
      <BreakdownRow
        label={
          <span>
            Net Sale Price For Ziraat{" "}
            <span
              className="text-[11px]"
              style={{ color: "var(--color-muted-text)" }}
            >
              (incl. tax)
            </span>
          </span>
        }
        value={money(variation.netSalePriceForZiraat)}
        separator
        bold
      />

      {variation.isAvailableForCreditBuyers && (
        <BreakdownRow
          label={`Credit Hike (${variation.creditSaleHikePercentage}%)`}
          value={`+ ${money(
            Number(variation.salePriceForCreditor) -
              Number(variation.netSalePriceForZiraat),
          )}`}
          accent="primary"
        />
      )}

      <div
        className="flex justify-between items-center pt-3 mt-1 border-t-2"
        style={{ borderColor: "var(--color-border)" }}
      >
        <span
          className="text-sm font-bold"
          style={{ color: "var(--color-black)" }}
        >
          {variation.isAvailableForCreditBuyers
            ? "Creditor Price"
            : "Final Price"}
        </span>
        <span
          className="text-base font-bold"
          style={{ color: "var(--color-primary)" }}
        >
          {money(
            variation.isAvailableForCreditBuyers
              ? variation.salePriceForCreditor
              : variation.netSalePriceForZiraat,
          )}
        </span>
      </div>
    </div>
  );
}

function PlainBreakdown({ product }) {
  const taxAmount =
    (Number(product.assignedPrice) * Number(product.taxRate)) / 100;

  return (
    <div
      className="rounded-xl border p-4 space-y-0"
      style={{
        borderColor: "var(--color-border)",
        backgroundColor: "var(--color-muted)",
      }}
    >
      <BreakdownRow label="M.R.P" value={money(product.maximumRetailPrice)} />
      <BreakdownRow label="Sale Price" value={money(product.assignedPrice)} />
      <BreakdownRow
        label={`Tax (${product.taxRate}%)`}
        value={`+ ${money(taxAmount)}`}
        muted
      />
      <BreakdownRow
        label={
          <span>
            Net Sale Price For Ziraat{" "}
            <span
              className="text-[11px]"
              style={{ color: "var(--color-muted-text)" }}
            >
              (incl. tax)
            </span>
          </span>
        }
        value={money(product.netSalePriceForZiraat)}
        separator
        bold
      />

      {product.isAvailableForCreditBuyers && (
        <BreakdownRow
          label={`Credit Hike (${product.creditSaleHikePercentage}%)`}
          value={`+ ${money(
            Number(product.salePriceForCreditor) -
              Number(product.netSalePriceForZiraat),
          )}`}
          accent="primary"
        />
      )}

      <div
        className="flex justify-between items-center pt-3 mt-1 border-t-2"
        style={{ borderColor: "var(--color-border)" }}
      >
        <span
          className="text-sm font-bold"
          style={{ color: "var(--color-black)" }}
        >
          {product.isAvailableForCreditBuyers
            ? "Creditor Price"
            : "Final Price"}
        </span>
        <span
          className="text-base font-bold"
          style={{ color: "var(--color-primary)" }}
        >
          {money(
            product.isAvailableForCreditBuyers
              ? product.salePriceForCreditor
              : product.netSalePriceForZiraat,
          )}
        </span>
      </div>
    </div>
  );
}

export default function ProductDetailsModal({ open, product, onClose }) {
  if (!product) return null;

  const hasVariations =
    Array.isArray(product.variations) && product.variations.length > 0;

  return (
    <Modal open={open} onClose={onClose} title={product.productName}>
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-4 text-sm">
          {!hasVariations && (
            <>
              <div>
                <p style={{ color: "var(--color-muted-text)" }}>Batch No.</p>
                <p
                  className="font-semibold"
                  style={{ color: "var(--color-black)" }}
                >
                  {product.batchNumber || "—"}
                </p>
              </div>
              <div>
                <p style={{ color: "var(--color-muted-text)" }}>
                  Manufacturing Date
                </p>
                <p
                  className="font-semibold"
                  style={{ color: "var(--color-black)" }}
                >
                  {formatDate(product.manufacturingDate)}
                </p>
              </div>
              <div>
                <p style={{ color: "var(--color-muted-text)" }}>Expiry Date</p>
                <p
                  className="font-semibold"
                  style={{ color: "var(--color-black)" }}
                >
                  {formatDate(product.expiryDate)}
                </p>
              </div>
            </>
          )}
          <div>
            <p style={{ color: "var(--color-muted-text)" }}>
              {hasVariations ? "Total Stock" : "Stock"}
            </p>
            <p
              className="font-semibold"
              style={{ color: "var(--color-black)" }}
            >
              {product.stockQuantity}
            </p>
          </div>
          <div>
            <p style={{ color: "var(--color-muted-text)" }}>Status</p>
            <span
              className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                product.isActive
                  ? "bg-green-100 text-[var(--color-primary)]"
                  : "bg-red-100 text-[var(--color-error)]"
              }`}
            >
              {product.isActive ? "Active" : "Inactive"}
            </span>
          </div>
        </div>

        {hasVariations ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Layers size={16} style={{ color: "var(--color-primary)" }} />
              <h3
                className="text-sm font-semibold"
                style={{ color: "var(--color-black)" }}
              >
                Price Breakdown by Size
              </h3>
            </div>

            {product.variations
              .slice()
              .sort((a, b) => (a.sortIndex ?? 0) - (b.sortIndex ?? 0))
              .map((v) => (
                <VariationBreakdown key={v.id} variation={v} />
              ))}
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Package size={16} style={{ color: "var(--color-primary)" }} />
              <h3
                className="text-sm font-semibold"
                style={{ color: "var(--color-black)" }}
              >
                Price Breakdown
              </h3>
            </div>
            <PlainBreakdown product={product} />
          </div>
        )}
      </div>
    </Modal>
  );
}
