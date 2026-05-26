import {
  MapPin,
  Package,
  Phone,
  User,
  Receipt,
  MapPinIcon,
  Package2,
} from "lucide-react";

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div className="flex items-center gap-3">
        {Icon && (
          <div className="flex h-9 w-9 items-center justify-center bg-[var(--color-primary)]/10">
            <Icon size={16} className="text-[var(--color-muted-text)]" />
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

export default function OrderInfoSection({ order }) {
  // ── Shipping address from API ──────────────────────────────────────────────
  const sa = order?.shippingAddress;

  const shippingAddress = sa
    ? {
        name: sa.contactName || "—",
        phone: sa.phone || "—",
        address: sa.addressLine1 || "—",
        address2: sa.addressLine2 || "",
        city: sa.cityName || sa.districtName || "—",
        state: sa.stateOrProvinceName || "—",
        postalCode: sa.zipCode || "—",
      }
    : null; // null = show "no address" UI

  // ── Order items from API ───────────────────────────────────────────────────
  const items = order?.orderItems || [];

  return (
    <div className="border-b border-[var(--color-border)] py-5">
      {/* ── ADDRESS INFORMATION ── */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[28px] border border-[var(--color-white)] bg-[var(--color-primary)]">
            <MapPinIcon size={18} className="text-[var(--color-white)]" />
          </div>
          <div>
       <h1 className=" text-[15px] sm:text-[17px] lg:text-[20px] font-semibold leading-tight text-[var(--color-black)]">
              Address Information
            </h1>
            <p className="text-xs text-[var(--color-muted-text)]">
              Customer shipping & billing details
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Billing Address — API has no separate billing, reuse shipping or show empty */}
        <div className="overflow-hidden rounded-[24px] border border-[var(--color-border)] bg-[var(--color-white)]">
          <div className="border-b border-[var(--color-border)] bg-[var(--color-black-hover)] py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--color-primary)]/10">
                <Receipt size={18} className="text-[var(--color-primary)]" />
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

          <div className="p-2">
            {shippingAddress ? (
              <>
                <InfoRow
                  icon={User}
                  label="Customer Name"
                  value={order?.customerName || "—"}
                />
                <InfoRow
                  icon={MapPin}
                  label="Address"
                  value={
                    <div className="text-right">
                      <p>{shippingAddress.address}</p>
                      {shippingAddress.address2 && (
                        <p className="text-xs text-[var(--color-muted-text)]">
                          {shippingAddress.address2}
                        </p>
                      )}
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
              </>
            ) : (
              <p className="px-4 py-6 text-sm text-[var(--color-muted-text)]">
                No billing address available
              </p>
            )}
          </div>
        </div>

        {/* Shipping Address */}
        <div className="group overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-[var(--color-white)]">
          <div className="border-b border-[var(--color-border)] bg-[var(--color-black-hover)] py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--color-primary)]/10">
                <Package size={18} className="text-[var(--color-primary)]" />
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

          <div className="p-2">
            {shippingAddress ? (
              <>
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
                      {shippingAddress.address2 && (
                        <p className="text-xs text-[var(--color-muted-text)]">
                          {shippingAddress.address2}
                        </p>
                      )}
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
              </>
            ) : (
              <p className="px-4 py-6 text-sm text-[var(--color-muted-text)]">
                No shipping address available
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ── PRODUCT INFORMATION ── */}
      <div className="overflow-hidden bg-[var(--color-white)] shadow-sm w-full">
        <div className="mt-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[28px] border border-[var(--color-white)] bg-[var(--color-primary)]">
                <Package2 size={18} className="text-[var(--color-white)]" />
              </div>
              <div>
             <h1 className=" text-[15px] sm:text-[17px] lg:text-[20px] font-semibold leading-tight text-[var(--color-black)]">
                  Product Information
                </h1>
                <p className="text-xs text-[var(--color-muted-text)]">
                  Order product details
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 w-full overflow-hidden">
          <div className="overflow-x-auto rounded-[24px] border border-[var(--color-border)]">
            <table className="w-full min-w-[950px] lg:min-w-full">
              <thead className="bg-[var(--color-gray)]">
                <tr>
                  {[
                    "Product",
                    "Price",
                    "Quantity",
                    "Total",
                    "Tax Amount",
                    "Tax %",
                    "Discount",
                    "Row Total",
                  ].map((col, i) => (
                    <th
                      key={col}
                      className={`whitespace-nowrap px-4 sm:px-5 py-4 text-[11px] sm:text-[12px] font-semibold uppercase text-[var(--color-black)] ${
                        i === 7 ? "text-right" : "text-left"
                      }`}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {items.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-5 py-8 text-center text-sm text-[var(--color-muted-text)]"
                    >
                      No items found
                    </td>
                  </tr>
                ) : (
                  items.map((item, index) => (
                    <tr
                      key={item.id ?? index}
                      className="border-t border-[var(--color-border)] transition hover:bg-[var(--color-muted)]"
                    >
                      <td className="px-4 sm:px-5 py-4 sm:py-5 min-w-[220px]">
                        <button className="text-sm font-medium text-[var(--color-primary)] transition hover:underline text-left">
                          {item.productName}
                        </button>
                      </td>

                      <td className="whitespace-nowrap px-4 sm:px-5 py-4 sm:py-5 text-sm text-[var(--color-black)]">
                        {item.productPriceString ||
                          `₹ ${item.productPrice?.toFixed(2)}`}
                      </td>

                      <td className="whitespace-nowrap px-4 sm:px-5 py-4 sm:py-5 text-sm text-[var(--color-black)]">
                        Ordered {item.quantity}
                      </td>

                      <td className="whitespace-nowrap px-4 sm:px-5 py-4 sm:py-5 text-sm text-[var(--color-black)]">
                        {item.totalString || `₹ ${item.total?.toFixed(2)}`}
                      </td>

                      <td className="whitespace-nowrap px-4 sm:px-5 py-4 sm:py-5 text-sm text-[var(--color-black)]">
                        {item.taxAmountString ||
                          `₹ ${item.taxAmount?.toFixed(2)}`}
                      </td>

                      <td className="whitespace-nowrap px-4 sm:px-5 py-4 sm:py-5 text-sm text-[var(--color-black)]">
                        {item.taxPercent}%
                      </td>

                      <td className="whitespace-nowrap px-4 sm:px-5 py-4 sm:py-5 text-sm text-[var(--color-black)]">
                        {item.discountAmountString ||
                          `₹ ${item.discountAmount?.toFixed(2)}`}
                      </td>

                      <td className="whitespace-nowrap px-4 sm:px-5 py-4 sm:py-5 text-right text-sm font-semibold text-[var(--color-black)]">
                        {item.rowTotalString ||
                          `₹ ${item.rowTotal?.toFixed(2)}`}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
