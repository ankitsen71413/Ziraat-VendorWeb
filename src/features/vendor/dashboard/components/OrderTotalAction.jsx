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
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import PaymentSummary from "./PaymentSummary";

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
    <div className="mt-6">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[28px] border border-[var(--color-white)] bg-[var(--color-primary)]">
            <Receipt size={18} className="text-[var(--color-white)]" />
          </div>
          <div>
            <h1 className=" text-[15px] sm:text-[17px] lg:text-[20px] font-semibold leading-tight text-[var(--color-black)]">
              Order Total & Action
            </h1>
            <p className="text-xs text-[var(--color-muted-text)]">
              Manage order activity and payment summary
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-6">
        {/* LEFT */}
        <div className="w-full">
          {/* HISTORY CARD */}
          <div className="overflow-hidden rounded-[32px] border border-[var(--color-primary)]/10">
            <div className="border-b border-[var(--color-border)]/70 px-4 sm:px-6 py-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                {/* Left */}
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-primary)]/10">
                    <ClipboardList
                      size={18}
                      className="text-[var(--color-primary)]"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-[15px] sm:text-[16px] font-semibold text-[var(--color-black)]">
                      Order History
                    </h3>

                    <p className="text-[11px] sm:text-xs text-[var(--color-muted-text)]">
                      Track updates and changes
                    </p>
                  </div>
                </div>

                {/* Updates Badge */}
                <div className="w-fit rounded-2xl bg-[var(--color-primary)]/10 px-4 py-2 text-[11px] sm:text-xs font-semibold text-[var(--color-primary)]">
                  {history.length} Updates
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] lg:min-w-full">
                <thead className="bg-[var(--color-gray)]">
                  <tr>
                    {["Date", "Status", "Note"].map((col) => (
                      <th
                        key={col}
                        className="whitespace-nowrap px-6 py-4 text-left text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-black)]"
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
                        colSpan={3}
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

          {/* UPDATE ORDER + PAYMENT SUMMARY */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_380px] py-8">
            <div className="overflow-hidden rounded-[32px] border border-[var(--color-primary)]/10 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
              {/* Header */}
              <div className="relative overflow-hidden border-b border-[var(--color-border)] px-6 py-5">
                <div className="absolute inset-0 bg-[var(--color-primary)]/[0.03]" />

                <div className="relative flex items-center gap-4">
                  <div className="flex  text-[var(--color-primary)] ">
                    <ClipboardList size={20} />
                  </div>

                  <div>
                    <h3 className="text-[18px] font-bold text-[var(--color-black)]">
                      Update Order
                    </h3>

                    <p className="mt-1 text-xs text-[var(--color-muted-text)]">
                      Change order status and leave notes for tracking
                    </p>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="space-y-6 p-6">
                {/* Status */}
                <div className=" ">
                  <SingleSelectInput
                    name="statusId"
                    label="Order Status"
                    placeholder="Change status"
                    disabled={statusLoading}
                    searchable
                    modalLabel="Change Order Status"
                    options={statusOptions.map((s) => ({
                      label: s.name,
                      value: s.id,
                    }))}
                    onValueChange={(value) => {
                      setStatusId(value);
                    }}
                  />
                </div>

                {/* Note */}
                <div className=" ">
                  <label className="mb-3 block text-xs font-semibold  text-[var(--color-black)]">
                    Internal Note
                  </label>

                  <textarea
                    rows={6}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Add update note, delivery information, customer remarks..."
                    className="w-full resize-none rounded-[18px] border border-[var(--color-border)] bg-white p-4 text-sm text-[var(--color-black)] outline-none transition-all duration-200 placeholder:text-[var(--color-muted-text)]"
                  />
                </div>

                {/* Action Area */}
                <div className="flex flex-col gap-4 border-t border-[var(--color-border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-black)]">
                      Ready to update?
                    </p>

                    <p className="text-xs text-[var(--color-muted-text)]">
                      Changes will be added to the order history.
                    </p>
                  </div>

                  <button
                    onClick={handleSave}
                    disabled={!statusId || isPending}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-[18px] bg-[var(--color-primary)] px-7 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(0,0,0,0.15)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_35px_rgba(0,0,0,0.2)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                  >
                    <SaveAll size={16} />

                    {isPending ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </div>
            </div>

            {/* Payment Summary */}
            <div className=" bg-white">
              <PaymentSummary order={order} />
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
    <div className="flex items-center justify-between gap-4 border-b border-[var(--color-red)]/60 sm:px-6 py-4 last:border-0">
      {/* Left */}
      <div className="flex min-w-0 flex-1 items-center gap-3 overflow-hidden">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-primary)]/[0.06]">
          <Icon size={16} className="text-[var(--color-primary)]" />
        </div>

        <span className="truncate text-sm font-medium text-[var(--color-black)]">
          {label}
        </span>
      </div>

      {/* Value */}
      <div className="min-w-[110px] shrink-0 text-right">
        <span className="block break-words text-sm font-bold text-[var(--color-black)]">
          {value || "₹0.00"}
        </span>
      </div>
    </div>
  );
}
