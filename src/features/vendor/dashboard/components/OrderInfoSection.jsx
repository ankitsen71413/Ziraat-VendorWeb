import {
  MapPin,
  Package,
  Phone,
  User,
  Receipt,
  MapPinIcon,
  Package2,
} from "lucide-react";

export default function OrderInfoSection({ order }) {
  // Dummy fallback data
  const billingAddress = order?.billingAddress || {
    name: "John Doe",
    address: "Lalchowk, near J&K Bank",
    city: "Srinagar",
    state: "Jammu & Kashmir",
    postalCode: "190001",
    phone: "1234567890",
  };

  const shippingAddress = order?.shippingAddress || {
    name: "John Doe",
    address: "Lalchowk, near J&K Bank",
    city: "Srinagar",
    state: "Jammu & Kashmir",
    postalCode: "190001",
    phone: "1234567890",
  };

  const items = order?.items || [
    {
      name: "Octagonal Brass Tray",
      price: 12.73,
      quantity: 1,
      total: 12.73,
      taxAmount: 1.27,
      taxPercent: 10,
      discount: 13.0,
      rowTotal: 1.0,
    },
    {
      name: "Premium Wooden Bowl",
      price: 18.99,
      quantity: 2,
      total: 37.98,
      taxAmount: 3.8,
      taxPercent: 10,
      discount: 5.0,
      rowTotal: 36.78,
    },
  ];

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-[var(--color-muted)]">
      <div className="flex items-center gap-3">
        {Icon && (
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-primary)]/10">
            <Icon
              size={16}
              className="text-[var(--color-primary)]"
            />
          </div>
        )}

        <span className="text-sm font-medium text-[var(--color-muted-text)]">
          {label}
        </span>
      </div>

      <div className="max-w-[55%] text-right text-sm text-[var(--color-black)]">
        {value}
      </div>
    </div>
  );
}
  return (
    <div className="space-y-8">
      {/* ADDRESS INFORMATION */}
      <div className="overflow-hidden  mt-6" >
        {/* Header */}
       <div className="py-5">
  <div className="flex items-center gap-3">
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary)]/10">
      <MapPinIcon
        size={18}
        className="text-[var(--color-primary)]"
      />
    </div>

    <div>
      <h2 className="text-[20px] font-bold text-[var(--color-black)]">
        Address Information
      </h2>

      <p className="text-xs text-[var(--color-muted-text)]">
        Customer shipping & billing details
      </p>
    </div>
  </div>
</div>

{/* Body */}
<div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
  {/* Billing Address */}
  <div className="group overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-[var(--color-white)] ">
    {/* Top */}
    <div className="border-b border-[var(--color-border)] bg-[var(--color-black-hover)] px-5 py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--color-primary)]/10">
          <Receipt
            size={18}
            className="text-[var(--color-primary)]"
          />
        </div>

        <div>
          <h3 className="text-[16px] font-semibold text-[var(--color-black)]">
            Billing Address
          </h3>

          <p className="text-xs text-[var(--color-muted-text)]">
            Customer billing details
          </p>
        </div>
      </div>
    </div>

    {/* Content */}
    <div className="p-2">
      <InfoRow
        icon={User}
        label="Customer Name"
        value={billingAddress.name}
      />

      <InfoRow
        icon={MapPin}
        label="Address"
        value={
          <div className="text-right">
            <p>{billingAddress.address}</p>

            <p className="mt-1 text-xs text-[var(--color-muted-text)]">
              {billingAddress.city}, {billingAddress.state},{" "}
              {billingAddress.postalCode}
            </p>
          </div>
        }
      />

      <InfoRow
        icon={Phone}
        label="Phone Number"
        value={billingAddress.phone}
      />
    </div>
  </div>

  {/* Shipping Address */}
  <div className="group overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-[var(--color-white)] ">
    {/* Top */}
    <div className="border-b border-[var(--color-border)] bg-[var(--color-black-hover)] px-5 py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--color-primary)]/10">
          <Package
            size={18}
            className="text-[var(--color-primary)]"
          />
        </div>

        <div>
          <h3 className="text-[16px] font-semibold text-[var(--color-black)]">
            Shipping Address
          </h3>

          <p className="text-xs text-[var(--color-muted-text)]">
            Delivery location details
          </p>
        </div>
      </div>
    </div>

    {/* Content */}
    <div className="p-2">
      <InfoRow
        icon={User}
        label="Customer Name"
        value={shippingAddress.name}
      />

      <InfoRow
        icon={MapPin}
        label="Address"
        value={
          <div className="text-right">
            <p>{shippingAddress.address}</p>

            <p className="mt-1 text-xs text-[var(--color-muted-text)]">
              {shippingAddress.city}, {shippingAddress.state},{" "}
              {shippingAddress.postalCode}
            </p>
          </div>
        }
      />

      <InfoRow
        icon={Phone}
        label="Phone Number"
        value={shippingAddress.phone}
      />
    </div>
  </div>
</div>
      </div>

      {/* PRODUCT INFORMATION */}
      <div className="overflow-hidden rounded-[32px] bg-[var(--color-white)] shadow-sm w-full">
  {/* Header */}
  <div className="py-4 sm:py-5">
    <div className="flex items-start sm:items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary)]/10">
        <Package2
          size={18}
          className="text-[var(--color-primary)]"
        />
      </div>

      <div className="min-w-0">
        <h2 className="text-[16px] sm:text-[18px] lg:text-[20px] font-bold text-[var(--color-black)] leading-tight">
          Product Information
        </h2>

        <p className="text-[11px] sm:text-xs text-[var(--color-muted-text)]">
          Order product details
        </p>
      </div>
    </div>
  </div>

  {/* Table */}
  <div className="mt-4 w-full overflow-hidden">
    <div
      className="
        overflow-x-auto
        rounded-[24px]
        border border-[var(--color-border)]
        [-webkit-overflow-scrolling:touch]
      "
    >
      <table className="w-full min-w-[950px] lg:min-w-full">
        <thead className="bg-[var(--color-black-hover)]">
          <tr>
            <th className="whitespace-nowrap px-4 sm:px-5 py-4 text-left text-[11px] sm:text-[12px] font-semibold uppercase text-[var(--color-black)]">
              Product
            </th>

            <th className="whitespace-nowrap px-4 sm:px-5 py-4 text-left text-[11px] sm:text-[12px] font-semibold uppercase text-[var(--color-black)]">
              Price
            </th>

            <th className="whitespace-nowrap px-4 sm:px-5 py-4 text-left text-[11px] sm:text-[12px] font-semibold uppercase text-[var(--color-black)]">
              Quantity
            </th>

            <th className="whitespace-nowrap px-4 sm:px-5 py-4 text-left text-[11px] sm:text-[12px] font-semibold uppercase text-[var(--color-black)]">
              Total
            </th>

            <th className="whitespace-nowrap px-4 sm:px-5 py-4 text-left text-[11px] sm:text-[12px] font-semibold uppercase text-[var(--color-black)]">
              Tax Amount
            </th>

            <th className="whitespace-nowrap px-4 sm:px-5 py-4 text-left text-[11px] sm:text-[12px] font-semibold uppercase text-[var(--color-black)]">
              Tax %
            </th>

            <th className="whitespace-nowrap px-4 sm:px-5 py-4 text-left text-[11px] sm:text-[12px] font-semibold uppercase text-[var(--color-black)]">
              Discount
            </th>

            <th className="whitespace-nowrap px-4 sm:px-5 py-4 text-right text-[11px] sm:text-[12px] font-semibold uppercase text-[var(--color-black)]">
              Row Total
            </th>
          </tr>
        </thead>

        <tbody>
          {items.map((item, index) => (
            <tr
              key={index}
              className="border-t border-[var(--color-border)] transition hover:bg-[var(--color-muted)]"
            >
              <td className="px-4 sm:px-5 py-4 sm:py-5 min-w-[220px]">
                <button className="text-sm font-medium text-[var(--color-primary)] transition hover:underline text-left">
                  {item.name}
                </button>
              </td>

              <td className="whitespace-nowrap px-4 sm:px-5 py-4 sm:py-5 text-sm text-[var(--color-black)]">
                ${item.price.toFixed(2)}
              </td>

              <td className="whitespace-nowrap px-4 sm:px-5 py-4 sm:py-5 text-sm text-[var(--color-black)]">
                Ordered {item.quantity}
              </td>

              <td className="whitespace-nowrap px-4 sm:px-5 py-4 sm:py-5 text-sm text-[var(--color-black)]">
                ${item.total.toFixed(2)}
              </td>

              <td className="whitespace-nowrap px-4 sm:px-5 py-4 sm:py-5 text-sm text-[var(--color-black)]">
                ${item.taxAmount.toFixed(2)}
              </td>

              <td className="whitespace-nowrap px-4 sm:px-5 py-4 sm:py-5 text-sm text-[var(--color-black)]">
                {item.taxPercent}%
              </td>

              <td className="whitespace-nowrap px-4 sm:px-5 py-4 sm:py-5 text-sm text-[var(--color-black)]">
                ${item.discount.toFixed(2)}
              </td>

              <td className="whitespace-nowrap px-4 sm:px-5 py-4 sm:py-5 text-right text-sm font-semibold text-[var(--color-black)]">
                ${item.rowTotal.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</div>
    </div>
  );
}