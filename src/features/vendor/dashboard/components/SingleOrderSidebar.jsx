import {
  Download,
  LayoutList,
  User,
  MapPin,
  Box,
  ArrowRight,
  Receipt,
  DollarSign,
} from "lucide-react";

function Avatar({ name }) {
  const initials =
    name
      ?.trim()
      ?.split(/\s+/)
      ?.map((w) => w[0])
      ?.slice(0, 2)
      ?.join("")
      ?.toUpperCase() || "?";

  return (
    <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-[18px] border border-[var(--color-primary)]/15 bg-[var(--color-primary)]/10 text-[18px] font-bold text-[var(--color-primary)] shadow-sm">
      {initials}
    </div>
  );
}

const navButtons = [
  {
    label: "Order Details",
    id: "order-details",
    Icon: LayoutList,
  },
  {
    label: "Address Information",
    id: "address-information",
    Icon: User,
  },
  {
    label: "Product Information",
    id: "product-information",
    Icon: MapPin,
  },
  {
    label: "Order Total & Action",
    id: "order-action",
    Icon: Box,
  },
];

export default function SingleOrderSidebar({
  order,
  total,
  scrollToSection,
  onNavClick,
}) {
  const handleNav = (id) => {
    scrollToSection?.(id);
    onNavClick?.();
  };

  return (
    <aside className=" lg:mt-24 w-full lg:w-[265px] lg:min-w-[265px] lg:max-w-[265px] lg:shrink-0 flex flex-col gap-3 lg:sticky lg:top-5 self-start">
      {/* Main Card */}
      <div className="rounded-[28px] border border-[var(--color-border)] bg-white p-3 shadow-sm">
        {/* Vendor Identity */}
        <div className="flex items-center gap-3 px-1">
          <Avatar name={order?.vendorName || "ABC Traders"} />

          <div className="min-w-0 flex-1">
            <h3 className="truncate text-[15px] font-bold tracking-tight text-[var(--color-black)]">
              {order?.vendorName || "ABC Traders"}
            </h3>

            <div className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary)]/10 px-2.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" />

              <span className="text-[10px] font-semibold tracking-wide text-[var(--color-primary)]">
                Verified Vendor
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-4 h-px bg-[var(--color-border)]" />

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-2">
          {[
            {
              Icon: Receipt,
              label: "Order ID",
              value: order?.id || "#08821",
            },
            {
              Icon: DollarSign,
              label: "Total",
              value: total || "$4,280",
            },
          ].map(({ Icon, label, value }) => (
            <div
              key={label}
              className="relative overflow-hidden rounded-[18px] border border-[var(--color-border)] bg-[var(--color-bg)] p-3 transition-all duration-300 hover:shadow-sm"
            >
              <div className="mb-2 flex items-center justify-between">
                <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[var(--color-primary)]/10">
                  <Icon
                    size={15}
                    className="text-[var(--color-primary)]"
                  />
                </div>

                <span className="h-[6px] w-[6px] rounded-full bg-[var(--color-primary)]/35" />
              </div>

              <div className="flex flex-col">
                <span className="text-[9px] font-bold uppercase tracking-[0.6px] text-[var(--color-muted-text)]">
                  {label}
                </span>

                <span className="mt-1 truncate font-mono text-[14px] font-bold text-[var(--color-black)]">
                  {value}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 h-[3px] w-full bg-[var(--color-primary)]/15" />
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-4 h-px bg-[var(--color-border)]" />

        {/* Navigation */}
        <nav className="flex flex-col gap-1">
          {navButtons.map(({ label, id, Icon }) => (
            <button
              key={id}
              onClick={() => handleNav(id)}
              className="group flex w-full items-center justify-between rounded-[18px] px-2 py-2.5 text-left transition-all duration-200 hover:bg-[var(--color-primary)]/[0.05] active:scale-[0.98]"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-white text-[var(--color-muted-text)] transition-all duration-200 group-hover:border-[var(--color-primary)]/20 group-hover:bg-[var(--color-primary)]/10 group-hover:text-[var(--color-primary)]">
                  <Icon size={15} />
                </span>

                <span className="text-[13px] font-semibold text-[var(--color-black)]">
                  {label}
                </span>
              </div>

              <ArrowRight
                size={14}
                className="text-[var(--color-muted-text)] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[var(--color-primary)]"
              />
            </button>
          ))}
        </nav>
      </div>

      {/* Download Button */}
      <button className="flex h-[52px] w-full items-center justify-center gap-2 rounded-[20px] bg-[var(--color-primary)] text-[13px] font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90 active:scale-[0.98]">
        <Download size={15} />
        Download Invoice
      </button>
    </aside>
  );
}