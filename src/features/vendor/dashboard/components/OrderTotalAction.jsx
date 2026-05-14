


import { useState } from "react";
import {
  SaveAll,
  ClipboardList,
  CircleDollarSign,
  BadgePercent,
  Truck,
  Wallet,
  Receipt,
  ChevronDown,
} from "lucide-react";

export default function OrderTotalAction({ order }) {
  const changeMethod = [
    { label: "New", value: "new" },
    { label: "Onhold", value: "onhold" },
    { label: "Pending Payment", value: "Pending Payment" },
    { label: "Invoiced", value: "invoiced" },
    { label: "Shipping", value: "shipping" },
    { label: "Shipped", value: "shipped" },
    { label: "Ship", value: "ship" },
    { label: "Processing", value: "processing" },
    { label: "Delivered", value: "delivered" },
    { label: "Cancelled", value: "cancelled" },
    { label: "Refunded", value: "refunded" },
    { label: "Completed", value: "completed" },
  ];

  const [status, setStatus] = useState("");
  const [note, setNote] = useState("");

  const [history, setHistory] = useState([
    {
      date: order?.created,
      status: "New",
      changedBy: order?.customer || "—",
      note: "—",
    },
    {
      date: order?.created,
      status: order?.status || "Pending",
      changedBy: "Administrator",
      note: "Updated order status",
    },
  ]);

  const handleSave = () => {
    if (!status) return;

    const newHistory = {
      date: new Date(),
      status,
      changedBy: "Administrator",
      note: note || "Status updated",
    };

    setHistory((prev) => [newHistory, ...prev]);

    setStatus("");
    setNote("");
  };

  function formatDate(date) {
    if (!date) return "—";

    return new Date(date).toLocaleString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
    });
  }

  return (
    <div className="mt-6 overflow-hidden bg-[var(--color-white)]">
      {/* Header */}
      <div className="flex items-center gap-3 py-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[var(--color-primary)]/10">
          <Receipt
            size={20}
            className="text-[var(--color-primary)]"
          />
        </div>

        <div>
          <h2 className="text-[20px] font-bold text-[var(--color-black)]">
            Order Total & Action
          </h2>

          <p className="text-xs text-[var(--color-muted-text)]">
            Manage order activity and payment summary
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* LEFT */}
        <div>
        {/* History Table */}
<div className="overflow-hidden rounded-[16px] border border-[var(--color-border)]">
  <div className="overflow-x-auto [-webkit-overflow-scrolling:touch]">
    <table className="w-full min-w-[700px] lg:min-w-full">
      <thead className="bg-[var(--color-black-hover)]">
        <tr>
          {["Date", "Status", "Changed By", "Note"].map((col) => (
            <th
              key={col}
              className="whitespace-nowrap px-4 py-3 text-left text-[10px] font-semibold uppercase text-[var(--color-black)]"
            >
              {col}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {history.map((item, index) => (
          <tr
            key={index}
            className="border-t border-[var(--color-border)] transition hover:bg-[var(--color-muted)]"
          >
            <td className="whitespace-nowrap px-4 py-3 text-sm text-[var(--color-black)]">
              {formatDate(item.date)}
            </td>

            <td className="whitespace-nowrap px-4 py-3 text-sm">
              <StatusBadge label={item.status} />
            </td>

            <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-[var(--color-primary)]">
              {item.changedBy}
            </td>

            <td className="min-w-[250px] px-4 py-3 text-xs text-[var(--color-black)]">
              {item.note}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>

          {/* Update Order Form */}
          <div className="mt-6">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[var(--color-primary)]/10">
                <ClipboardList
                  size={16}
                  className="text-[var(--color-primary)]"
                />
              </div>

              <h3 className="text-sm font-medium text-[var(--color-black)]">
                Update Order
              </h3>
            </div>

            <div className="space-y-4">
              {/* Status Select */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[var(--color-black)]">
                  Order Status
                </label>

                <div className="relative">
                  <select
                    name="status"
                    value={status}
                    onChange={(e) =>
                      setStatus(e.target.value)
                    }
                    className="w-full appearance-none rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] px-3.5 py-2.5 pr-9 text-sm text-[var(--color-black)] outline-none transition focus:border-[var(--color-primary)]"
                  >
                    <option value="" disabled>
                      Change status
                    </option>

                    {changeMethod.map((m) => (
                      <option
                        key={m.value}
                        value={m.label}
                      >
                        {m.label}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-muted-text)]"
                  />
                </div>
              </div>

              {/* Note */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[var(--color-black)]">
                  Note
                </label>

                <textarea
                  rows={4}
                  value={note}
                  onChange={(e) =>
                    setNote(e.target.value)
                  }
                  placeholder="Add note..."
                  className="w-full resize-none rounded-xl border border-[var(--color-border)] p-3.5 text-sm text-[var(--color-black)] outline-none transition placeholder:text-[var(--color-muted-text)] focus:border-[var(--color-primary)]"
                />
              </div>

              <button
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[var(--color-primary-hover)]"
              >
                <SaveAll size={15} />
                Save Changes
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div>
          <div className="overflow-hidden rounded-[16px] border border-[var(--color-border)] bg-[var(--color-white)]">
            <div className="flex items-center gap-2.5 border-b border-[var(--color-border)] bg-[var(--color-black-hover)] px-4 py-3.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[var(--color-primary)]/10">
                <CircleDollarSign
                  size={16}
                  className="text-[var(--color-primary)]"
                />
              </div>

              <h3 className="text-sm font-medium text-[var(--color-black)]">
                Payment Summary
              </h3>
            </div>

            <PriceRow
              icon={Receipt}
              label="Subtotal"
              value="$12.73"
            />
            <PriceRow
              icon={Truck}
              label="Shipping"
              value="$0.00"
            />
            <PriceRow
              icon={BadgePercent}
              label="Tax"
              value="$1.27"
            />
            <PriceRow
              icon={BadgePercent}
              label="Discount"
              value="$13.00"
            />
            <PriceRow
              icon={Wallet}
              label="Payment Fee"
              value="$0.00"
            />

            <div className="flex items-center justify-between border-t border-[var(--color-border)] bg-[var(--color-black-hover)] px-5 py-4">
              <span className="text-sm font-medium text-[var(--color-black)]">
                Order Total
              </span>

              <span className="text-xl font-medium text-[var(--color-primary)]">
                ${order?.total?.toFixed(2) || "0.00"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ label }) {
  return (
    <span className="inline-flex items-center rounded-full bg-[var(--color-primary)]/10 px-2.5 py-0.5 text-[11px] font-medium text-[var(--color-primary)]">
      {label}
    </span>
  );
}

function PriceRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-3.5 transition last:border-b-0 hover:bg-[var(--color-muted)]">
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-[var(--color-primary)]/10">
          <Icon
            size={14}
            className="text-[var(--color-primary)]"
          />
        </div>

        <span className="text-sm text-[var(--color-black)]">
          {label}
        </span>
      </div>

      <span className="text-sm font-medium text-[var(--color-black)]">
        {value}
      </span>
    </div>
  );
}