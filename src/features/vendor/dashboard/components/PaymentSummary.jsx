import {
  CircleDollarSign,
  Receipt,
  Truck,
  BadgePercent,
  Wallet,
} from "lucide-react";

export default function PaymentSummary({ order }) {
  const total =
    order?.orderTotalString ||
    `₹${order?.orderTotal?.toFixed(2) || "0.00"}`;

  return (
    <div className="overflow-hidden rounded-[32px] border border-[var(--color-primary)]/10  ">
      {/* Header */}
      <div className="relative overflow-hidden border-b border-[var(--color-border)] px-6 py-5">
        <div className="absolute inset-0 bg-[var(--color-primary)]/[0.03]" />

        <div className="relative flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center  text-[var(--color-primary)]  ">
            <CircleDollarSign size={20} />
          </div>

          <div className="min-w-0">
            <h3 className="text-[18px] font-bold text-[var(--color-black)]">
              Payment Summary
            </h3>

            <p className="text-xs text-[var(--color-muted-text)]">
              Detailed payment breakdown
            </p>
          </div>
        </div>
      </div>

      {/* Breakdown */}
      <div className="space-y-6 p-3 py-8">
        <SummaryRow
          icon={Receipt}
          label="Subtotal"
          value={order?.subtotalString || "₹0.00"}
        />

        <SummaryRow
          icon={Truck}
          label="Shipping"
          value={order?.shippingAmountString || "₹0.00"}
        />

        <SummaryRow
          icon={BadgePercent}
          label="Tax"
          value={order?.taxAmountString || "₹0.00"}
        />

        <SummaryRow
          icon={BadgePercent}
          label="Discount"
          value={order?.discountAmountString || "₹0.00"}
          negative
        />

        <SummaryRow
          icon={Wallet}
          label="Payment Fee"
          value={order?.paymentFeeAmountString || "₹0.00"}
        />
      </div>

      {/* Total Section */}
      <div className="border-t border-[var(--color-border)] bg-[var(--color-primary)]/[0.04] px-6 py-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-muted-text)]">
              Final Amount
            </p>

            <p className="mt-1 text-sm text-[var(--color-black)]">
              Including taxes & fees
            </p>
          </div>

          <div className="text-right">
            <div className="text-[23px] font-black tracking-[-0.04em] text-[var(--color-primary)]">
              {total}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({
  icon: Icon,
  label,
  value,
  negative = false,
}) {
  return (
    <div className="group flex items-center justify-between  bg-white]">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary)]/10 transition-all duration-200 group-hover:bg-[var(--color-primary)]/15">
          <Icon
            size={16}
            className="text-[var(--color-primary)]"
          />
        </div>

        <div>
          <p className="text-sm font-medium text-[var(--color-black)]">
            {label}
          </p>
        </div>
      </div>

      <span
        className={`text-sm font-bold ${
          negative
            ? "text-red-500"
            : "text-[var(--color-black)]"
        }`}
      >
        {negative ? "-" : ""}
        {value}
      </span>
    </div>
  );
}