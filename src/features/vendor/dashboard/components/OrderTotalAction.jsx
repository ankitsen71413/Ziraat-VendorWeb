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
import ContentWrapper from "@/components/shared/ContentWrapper";
import {
  useUpdateVendorOrderStatus,
  useGetOrderStatuses,
} from "@/features/vendor/dashboard/hooks/useAllVerdorOrders.hooks";
import { useParams } from "react-router-dom";

export default function OrderTotalAction({ order, orderHistory = [] }) {
  const { id } = useParams();
  const orderId = Number(id);

  const [statusId, setStatusId] = useState("");
  const [note, setNote] = useState("");

  const { mutate: updateStatus, isPending } = useUpdateVendorOrderStatus();
  const { data: statusOptions = [], isLoading: statusLoading } =
    useGetOrderStatuses();

  // Local additions from save actions appended on top of API history
  const [localHistory, setLocalHistory] = useState([]);

  const history = [...localHistory, ...orderHistory];

  const handleSave = () => {
    if (!statusId) return;

    const selectedLabel =
      statusOptions.find((s) => s.id === Number(statusId))?.name || statusId;

    updateStatus(
      { orderId, statusId: Number(statusId), note: note || "Status updated" },
      {
        onSuccess: () => {
          setLocalHistory((prev) => [
            {
              createdOn: new Date().toISOString(),
              newStatus: selectedLabel,
              oldStatus: order?.orderStatusString || "",
              createdByFullName: "Administrator",
              note: note || "Status updated",
            },
            ...prev,
          ]);
          setStatusId("");
          setNote("");
        },
      },
    );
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
    <ContentWrapper>
      <div className="mt-6">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[28px] border border-[var(--color-white)] bg-[var(--color-primary)]">
              <Receipt size={18} className="text-[var(--color-white)]" />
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
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 xl:grid-cols-2">
          {/* LEFT */}
          <div className="space-y-6">
            {/* HISTORY CARD */}
            <div className="overflow-hidden rounded-[32px] border border-[var(--color-primary)]/10 bg-[linear-gradient(135deg,rgba(var(--color-primary-rgb),0.025)_0%,#ffffff_45%,rgba(var(--color-primary-rgb),0.015)_100%)] shadow-[0_10px_40px_rgba(15,23,42,0.05)]">
              <div className="flex items-center justify-between border-b border-[var(--color-border)]/70 px-6 py-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center">
                    <ClipboardList
                      size={24}
                      className="text-[var(--color-primary)]"
                    />
                  </div>
                  <div>
                    <h3 className="text-[20px] font-bold tracking-[-0.03em] text-[var(--color-black)]">
                      Order History
                    </h3>
                    <p className="text-xs text-[var(--color-muted-text)]">
                      Track updates and changes
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl bg-[var(--color-primary)]/10 px-4 py-2 text-xs font-semibold text-[var(--color-primary)]">
                  {history.length} Updates
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] lg:min-w-full">
                  <thead className="bg-[var(--color-gray)]">
                    <tr>
                      {["Date", "Status", "Changed By", "Note"].map((col) => (
                        <th
                          key={col}
                          className="whitespace-nowrap px-6 py-4 text-left text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-muted-text)]"
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {history.length === 0 ? (
                      <tr>
                        <td
                          colSpan={4}
                          className="px-6 py-8 text-center text-sm text-[var(--color-muted-text)]"
                        >
                          No history available
                        </td>
                      </tr>
                    ) : (
                      history.map((item, index) => (
                        <tr
                          key={index}
                          className="border-t border-[var(--color-border)]/70 transition duration-200 hover:bg-[var(--color-primary)]/[0.025]"
                        >
                          <td className="whitespace-nowrap px-6 py-5 text-sm font-medium text-[var(--color-black)]">
                            {formatDate(item.createdOn)}
                          </td>
                          <td className="whitespace-nowrap px-6 py-5">
                            <StatusBadge
                              label={item.newStatus || item.oldStatus || "—"}
                            />
                          </td>
                          <td className="whitespace-nowrap px-6 py-5 text-sm font-medium text-[var(--color-muted-text)]">
                            {item.createdByFullName || "—"}
                          </td>
                          <td className="min-w-[260px] px-6 py-5 text-sm text-[var(--color-black)]">
                            {item.note || "—"}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* UPDATE ORDER CARD */}
            <div className="overflow-hidden rounded-[32px] border border-[var(--color-primary)]/10 bg-white shadow-[0_10px_40px_rgba(15,23,42,0.05)]">
              <div className="border-b border-[var(--color-border)]/70 px-6 py-5">
                <div className="flex items-center gap-4">
                  <div className="flex shrink-0 items-center justify-center">
                    <ClipboardList
                      size={20}
                      className="text-[var(--color-primary)]"
                    />
                  </div>
                  <div>
                    <h2 className="text-[18px] font-bold text-[var(--color-black)]">
                      Update Order
                    </h2>
                    <p className="text-xs text-[var(--color-muted-text)]">
                      Update status and add notes
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-5 p-6">
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-muted-text)]">
                    Order Status
                  </label>
                  <div className="relative">
                    <select
                      value={statusId}
                      onChange={(e) => setStatusId(e.target.value)}
                      disabled={statusLoading}
                      className="w-full appearance-none rounded-[20px] border border-[var(--color-border)] bg-[var(--color-muted)]/20 px-4 py-3.5 pr-10 text-sm font-medium text-[var(--color-black)] outline-none transition duration-200 focus:border-[var(--color-primary)] focus:bg-white disabled:opacity-50"
                    >
                      <option value="" disabled>
                        {statusLoading
                          ? "Loading statuses..."
                          : "Change status"}
                      </option>
                      {statusOptions.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-muted-text)]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-muted-text)]">
                    Note
                  </label>
                  <textarea
                    rows={5}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Add update note..."
                    className="w-full resize-none rounded-[20px] border border-[var(--color-border)] bg-[var(--color-muted)]/20 p-4 text-sm text-[var(--color-black)] outline-none transition duration-200 placeholder:text-[var(--color-muted-text)] focus:border-[var(--color-primary)] focus:bg-white"
                  />
                </div>

                <button
                  onClick={handleSave}
                  disabled={!statusId || isPending}
                  className="inline-flex h-12 items-center gap-2 rounded-[18px] bg-[var(--color-primary)] px-6 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(0,0,0,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(0,0,0,0.16)] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  <SaveAll size={16} />
                  {isPending ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT — Payment Summary */}
          <div>
            <div className="overflow-hidden rounded-[32px] border border-[var(--color-primary)]/10 bg-[linear-gradient(135deg,rgba(var(--color-primary-rgb),0.03)_0%,#ffffff_45%,rgba(var(--color-primary-rgb),0.015)_100%)] shadow-[0_10px_40px_rgba(15,23,42,0.05)] transition-all duration-300 hover:shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
              <div className="flex items-center justify-between border-b border-[var(--color-border)]/70 px-6 py-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center">
                    <CircleDollarSign
                      size={24}
                      className="text-[var(--color-primary)]"
                    />
                  </div>
                  <div>
                    <h3 className="text-[20px] font-bold tracking-[-0.03em] text-[var(--color-black)]">
                      Payment Summary
                    </h3>
                    <p className="text-xs text-[var(--color-muted-text)]">
                      Detailed payment breakdown
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl px-4 py-2 text-xs font-semibold text-[var(--color-primary)]">
                  Paid
                </div>
              </div>

              <div className="px-2 py-2">
                <PriceRow
                  icon={Receipt}
                  label="Subtotal"
                  value={order?.subtotalString || "₹0.00"}
                />
                <PriceRow
                  icon={Truck}
                  label="Shipping"
                  value={order?.shippingAmountString || "₹0.00"}
                />
                <PriceRow
                  icon={BadgePercent}
                  label="Tax"
                  value={order?.taxAmountString || "₹0.00"}
                />
                <PriceRow
                  icon={BadgePercent}
                  label="Discount"
                  value={order?.discountAmountString || "₹0.00"}
                />
                <PriceRow
                  icon={Wallet}
                  label="Payment Fee"
                  value={order?.paymentFeeAmountString || "₹0.00"}
                />
              </div>

              <div className="border-t border-[var(--color-border)] bg-[var(--color-primary)]/[0.03] px-6 py-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-muted-text)]">
                      Final Amount
                    </p>
                    <h4 className="mt-1 text-sm font-medium text-[var(--color-black)]">
                      Order Total
                    </h4>
                  </div>
                  <div className="text-right">
                    <div className="text-[30px] font-black tracking-[-0.04em] text-[var(--color-primary)]">
                      {order?.orderTotalString ||
                        `₹${order?.orderTotal?.toFixed(2) || "0.00"}`}
                    </div>
                    <p className="text-xs text-[var(--color-muted-text)]">
                      Including taxes & fees
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentWrapper>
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
          <Icon size={14} className="text-[var(--color-muted-text)]" />
        </div>
        <span className="text-sm text-[var(--color-black)]">{label}</span>
      </div>
      <span className="text-sm font-medium text-[var(--color-black)]">
        {value}
      </span>
    </div>
  );
}
