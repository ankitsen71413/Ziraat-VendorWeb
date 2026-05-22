// import { Download, LayoutList, User, MapPin, Box, ArrowRight, Receipt, DollarSign } from "lucide-react";

// function Avatar({ name }) {
//   const initials =
//     name?.trim()?.split(/\s+/)?.map((w) => w[0])?.slice(0, 2)?.join("")?.toUpperCase() || "?";
//   return (
//     <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[16px] border border-[var(--color-primary)]/15 bg-[var(--color-primary)]/10 text-[17px] font-bold text-[var(--color-primary)]">
//       {initials}
//     </div>
//   );
// }

// const navButtons = [
//   { label: "Order Summary",        id: "order-summary",        Icon: LayoutList },
//   { label: "Customer Information", id: "customer-information", Icon: User       },
//   { label: "Address Information",  id: "address-information",  Icon: MapPin     },
//   { label: "Product Information",  id: "product-information",  Icon: Box        },
// ];

// export default function SingleOrderSidebar({ order, total, scrollToSection }) {
//   return (
//     <aside className="flex w-full flex-col gap-3 lg:w-[280px] lg:shrink-0">

//       <div className="rounded-3xl border border-[var(--color-border)] bg-white p-4 lg:p-5">

//         {/* Vendor Identity — row on mobile, column on desktop */}
//         <div className="flex items-center gap-3 lg:flex-col lg:items-center lg:gap-2.5">
//           <Avatar name={order?.vendorName || "ABC Traders"} />
//           <div className="flex min-w-0 flex-col gap-1 lg:items-center lg:gap-1.5">
//             <h3 className="truncate text-[15px] font-bold tracking-tight text-[var(--color-black)] lg:text-[17px]">
//               {order?.vendorName || "ABC Traders"}
//             </h3>
//             <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary)]/10 px-3 py-1">
//               <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" />
//               <span className="text-[10px] font-bold tracking-wide text-[var(--color-primary)]">
//                 Verified Vendor
//               </span>
//             </div>
//           </div>
//         </div>

//         <div className="my-4 h-px bg-[var(--color-border)]" />

//         {/* Quick Stats */}
//         <div className="grid grid-cols-2 gap-2">
//           {[
//             { Icon: Receipt,    label: "Order ID", value: order?.id || "#08821" },
//             { Icon: DollarSign, label: "Total",    value: total     || "$4,280" },
//           ].map(({ Icon, label, value }) => (
//             <div
//               key={label}
//               className="relative flex flex-col gap-2.5 overflow-hidden rounded-[18px] border border-[var(--color-border)] bg-white p-3"
//             >
//               <div className="flex items-center justify-between">
//                 <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[var(--color-primary)]/10">
//                   <Icon size={16} className="text-[var(--color-primary)]" />
//                 </div>
//                 <span className="h-[6px] w-[6px] rounded-full bg-[var(--color-primary)]/35" />
//               </div>
//               <div className="flex flex-col gap-0.5">
//                 <span className="text-[10px] font-bold uppercase tracking-[0.5px] text-[var(--color-muted-text)]">
//                   {label}
//                 </span>
//                 <span className="font-mono text-[15px] font-bold leading-none tracking-tight text-[var(--color-black)]">
//                   {value}
//                 </span>
//               </div>
//               <div className="absolute bottom-0 left-0 right-0 h-[3px] rounded-b-[18px] bg-[var(--color-primary)]/20" />
//             </div>
//           ))}
//         </div>

//         <div className="my-4 h-px bg-[var(--color-border)]" />

//         {/* Nav */}
//         <nav className="flex flex-col gap-0.5">
//           {navButtons.map(({ label, id, Icon }) => (
//             <button
//               key={id}
//               onClick={() => scrollToSection?.(id)}
//               className="group flex w-full items-center justify-between rounded-2xl px-2.5 py-3 text-left transition-colors active:bg-[var(--color-primary)]/[0.06] lg:hover:bg-[var(--color-primary)]/[0.06]"
//             >
//               <div className="flex items-center gap-2.5">
//                 <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-white text-[var(--color-muted-text)] transition-all group-active:border-[var(--color-primary)]/20 group-active:bg-[var(--color-primary)]/10 group-active:text-[var(--color-primary)] lg:group-hover:border-[var(--color-primary)]/20 lg:group-hover:bg-[var(--color-primary)]/10 lg:group-hover:text-[var(--color-primary)]">
//                   <Icon size={15} />
//                 </span>
//                 <span className="text-[13px] font-semibold text-[var(--color-black)]">{label}</span>
//               </div>
//               {/* chevron on mobile, arrow on desktop */}
//               <ArrowRight
//                 size={14}
//                 className="text-[var(--color-border)] transition-all group-active:text-[var(--color-primary)] lg:group-hover:translate-x-0.5 lg:group-hover:text-[var(--color-primary)]"
//               />
//             </button>
//           ))}
//         </nav>
//       </div>

//       {/* Download */}
//       <button className="flex h-[52px] w-full items-center justify-center gap-2 rounded-[18px] bg-[var(--color-primary)] text-[13px] font-bold text-white active:opacity-90 lg:hover:opacity-85 lg:hover:-translate-y-0.5 transition-all">
//         <Download size={15} />
//         Download Invoice
//       </button>
//     </aside>
//   );
// }



import { Download, LayoutList, User, MapPin, Box, ArrowRight, Receipt, DollarSign } from "lucide-react";

function Avatar({ name }) {
  const initials =
    name?.trim()?.split(/\s+/)?.map((w) => w[0])?.slice(0, 2)?.join("")?.toUpperCase() || "?";
  return (
    <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[16px] border border-[var(--color-primary)]/15 bg-[var(--color-primary)]/10 text-[17px] font-bold text-[var(--color-primary)]">
      {initials}
    </div>
  );
}

const navButtons = [
  { label: "Order Summary",        id: "order-summary",        Icon: LayoutList },
  { label: "Customer Information", id: "customer-information", Icon: User       },
  { label: "Address Information",  id: "address-information",  Icon: MapPin     },
  { label: "Product Information",  id: "product-information",  Icon: Box        },
];

export default function SingleOrderSidebar({ order, total, scrollToSection, onNavClick }) {

  const handleNav = (id) => {
    scrollToSection?.(id);
    onNavClick?.();
  };

  return (
    <aside className="flex w-full flex-col gap-3">

      <div className="rounded-3xl border border-[var(--color-border)] bg-white p-4">

        {/* Vendor Identity */}
        <div className="flex items-center gap-3">
          <Avatar name={order?.vendorName || "ABC Traders"} />
          <div className="flex min-w-0 flex-col gap-1">
            <h3 className="truncate text-[15px] font-bold tracking-tight text-[var(--color-black)]">
              {order?.vendorName || "ABC Traders"}
            </h3>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary)]/10 px-3 py-1 w-fit">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" />
              <span className="text-[10px] font-bold tracking-wide text-[var(--color-primary)]">
                Verified Vendor
              </span>
            </div>
          </div>
        </div>

        <div className="my-4 h-px bg-[var(--color-border)]" />

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-2">
          {[
            { Icon: Receipt,    label: "Order ID", value: order?.id || "#08821" },
            { Icon: DollarSign, label: "Total",    value: total     || "$4,280" },
          ].map(({ Icon, label, value }) => (
            <div
              key={label}
              className="relative flex flex-col gap-2.5 overflow-hidden rounded-[18px] border border-[var(--color-border)] bg-white p-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[var(--color-primary)]/10">
                  <Icon size={16} className="text-[var(--color-primary)]" />
                </div>
                <span className="h-[6px] w-[6px] rounded-full bg-[var(--color-primary)]/35" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-bold uppercase tracking-[0.5px] text-[var(--color-muted-text)]">
                  {label}
                </span>
                <span className="font-mono text-[15px] font-bold leading-none tracking-tight text-[var(--color-black)]">
                  {value}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-[3px] rounded-b-[18px] bg-[var(--color-primary)]/20" />
            </div>
          ))}
        </div>

        <div className="my-4 h-px bg-[var(--color-border)]" />

        {/* Nav */}
        <nav className="flex flex-col gap-0.5">
          {navButtons.map(({ label, id, Icon }) => (
            <button
              key={id}
              onClick={() => handleNav(id)}
              className="group flex w-full items-center justify-between rounded-2xl px-2.5 py-3 text-left transition-colors active:bg-[var(--color-primary)]/[0.06] lg:hover:bg-[var(--color-primary)]/[0.06]"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-white text-[var(--color-muted-text)] transition-all group-active:border-[var(--color-primary)]/20 group-active:bg-[var(--color-primary)]/10 group-active:text-[var(--color-primary)] lg:group-hover:border-[var(--color-primary)]/20 lg:group-hover:bg-[var(--color-primary)]/10 lg:group-hover:text-[var(--color-primary)]">
                  <Icon size={15} />
                </span>
                <span className="text-[13px] font-semibold text-[var(--color-black)]">{label}</span>
              </div>
              <ArrowRight
                size={14}
                className="text-[var(--color-border)] transition-all group-active:text-[var(--color-primary)] lg:group-hover:translate-x-0.5 lg:group-hover:text-[var(--color-primary)]"
              />
            </button>
          ))}
        </nav>
      </div>

      {/* Download */}
      <button className="flex h-[52px] w-full items-center justify-center gap-2 rounded-[18px] bg-[var(--color-primary)] text-[13px] font-bold text-white transition-all active:opacity-90 lg:hover:-translate-y-0.5 lg:hover:opacity-85">
        <Download size={15} />
        Download Invoice
      </button>

    </aside>
  );
}