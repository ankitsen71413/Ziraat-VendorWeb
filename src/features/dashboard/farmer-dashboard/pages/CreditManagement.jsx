import React from "react";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";
import ContentWrapper from "@/components/shared/ContentWrapper";
import { useCreditManagement } from "@/hooks/HomeHooks/AnalyticsHoooks/useCreditManagement"; // adjust path
import Spinner from "@/components/ui/Spinner";

const inr = (amount) =>
  `₹${Number(amount).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const formatDate = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function CreditManagement() {
  const { data, isLoading, isError } = useCreditManagement();

  if (isLoading) {
    return (
      <ContentWrapper>
        <div className="min-h-screen flex items-center justify-center text-[var(--color-black)]">
          <Spinner />
        </div>
      </ContentWrapper>
    );
  }

  if (isError || !data) {
    return (
      <ContentWrapper>
        <div className="min-h-screen flex items-center justify-center text-[var(--color-error)]">
          Failed to load credit data.
        </div>
      </ContentWrapper>
    );
  }

  const cardBase =
    "bg-white border border-[var(--color-gray)] rounded-xl transition-all";

  const statusBadge = (status) =>
    status === "Active"
      ? "bg-[var(--color-primary)] text-white"
      : "bg-[var(--color-secondary)] text-white";

  const paymentStatusBadge = (status) =>
    status === "Settled"
      ? "bg-[var(--color-primary)] text-white"
      : "bg-[var(--color-secondary)] text-white";

  const {
    creditClients,
    billingStatements,
    paymentReminderRules,
    settlementDiscountControls,
  } = data;

  return (
    <ContentWrapper>
      <div className="space-y-8 pt-4 pb-6">
        <VendorDashboardHeader
          title="Credit Management Dashboard"
          description="Manage credit clients, billing, payment reminders, and settlement discounts"
        />

        {/* CREDIT CLIENTS */}
        <section>
          <h3 className="text-lg font-semibold mb-4">Credit Clients</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {creditClients.map((client) => (
              <div key={client.customerId} className={`${cardBase} p-4`}>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold">{client.customerName}</p>
                    {/* <p className="text-xs text-[var(--color-secondary)]">
                      Vendor Code • {client.vendorCode}
                    </p> */}
                  </div>
                  <span
                    className={`py-0.5 px-2 rounded-full text-xs font-semibold ${statusBadge(client.status)}`}
                  >
                    {client.status}
                  </span>
                </div>

                <div className="mt-4 rounded-lg p-3 bg-[var(--color-black-hover)]">
                  <p className="text-xs text-[var(--color-secondary)]">
                    Credit Limit
                  </p>
                  <p className="text-lg font-semibold text-[var(--color-primary)]">
                    {inr(client.creditLimit)}
                  </p>
                </div>

                <div className="mt-3 flex justify-between text-xs text-[var(--color-secondary)]">
                  <span>From: {formatDate(client.from)}</span>
                  <span>
                    Till: {client.till ? formatDate(client.till) : "—"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BILLING */}
        <section className={cardBase}>
          <div className="p-4 border-b border-[var(--color-gray)]">
            <h3 className="text-lg font-semibold">Billing & Statements</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-sm">
              <thead className="bg-[var(--color-black-hover)]">
                <tr>
                  {[
                    "Buyer",
                    "Invoice",
                    "Dates",
                    "Amount",
                    "Status",
                    "Settlement",
                    "Actions",
                  ].map((h) => (
                    <th key={h} className="px-4 py-3 text-left font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {billingStatements.map((bill) => (
                  <tr
                    key={bill.invoice}
                    className="border-t border-[var(--color-gray)]"
                  >
                    <td className="px-4 py-3 font-medium">{bill.buyer}</td>
                    <td className="px-4 py-3">#{bill.invoice}</td>
                    <td className="px-4 py-3 text-xs">
                      <div>Invoice: {formatDate(bill.invoiceDate)}</div>
                      <div>Due: {formatDate(bill.dueDate)}</div>
                    </td>
                    <td className="px-4 py-3 font-semibold">
                      {inr(bill.amount)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`py-0.5 px-2 rounded-full text-xs font-semibold ${paymentStatusBadge(bill.status)}`}
                      >
                        {bill.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-semibold text-[var(--color-primary)]">
                      {inr(bill.settlement)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2 text-xs">
                        {bill.actions.map((action) => (
                          <button
                            key={action}
                            className={
                              action === "PDF"
                                ? "text-[var(--color-primary)] font-medium hover:underline"
                                : action === "WhatsApp"
                                  ? "text-[var(--color-secondary)] font-medium hover:underline"
                                  : "text-[var(--color-black)] font-medium hover:underline"
                            }
                          >
                            {action}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* REMINDERS */}
        <section className={`${cardBase} p-4`}>
          <h3 className="text-lg font-semibold mb-4">Payment Reminder Rules</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {paymentReminderRules.map((rule, i) => (
              <div key={i} className={`${cardBase} p-4`}>
                <div className="flex justify-between mb-2">
                  <p className="font-semibold text-sm">{rule.name}</p>
                  <span className="py-0.5 px-2 rounded-full text-xs bg-[var(--color-black-hover)]">
                    {rule.timing}
                  </span>
                </div>

                {rule.penaltyApplicable && (
                  <span className="inline-block mb-2 py-0.5 px-2 rounded-full text-xs bg-red-50 text-red-500">
                    Penalty Applicable
                  </span>
                )}

                <p className="text-xs text-[var(--color-secondary)] mb-1">
                  Channels
                </p>
                <div className="flex flex-wrap gap-2">
                  {rule.channels.map((channel) => (
                    <span
                      key={channel}
                      className="py-0.5 px-2 rounded-md text-xs bg-[var(--color-black-hover)]"
                    >
                      {channel}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SETTLEMENT */}
        <section>
          <h3 className="text-lg font-semibold mb-4">
            Settlement Discount Controls
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                label: "Discount Enabled",
                value: settlementDiscountControls.discountEnabled
                  ? "Yes"
                  : "No",
                color: settlementDiscountControls.discountEnabled
                  ? "text-[var(--color-primary)]"
                  : "text-[var(--color-secondary)]",
              },
              {
                label: "Discount Percentage",
                value: `${settlementDiscountControls.discountPercentage ?? 0}%`,
                color: "text-[var(--color-secondary)]",
              },
              {
                label: "Validity Window",
                value: `${settlementDiscountControls.validityWindowDays ?? 0} Days`,
                extra: `Auto Deduction: ${
                  settlementDiscountControls.autoDeductionEnabled
                    ? "Enabled"
                    : "Disabled"
                }`,
                color: "text-[var(--color-primary)]",
              },
            ].map((item, i) => (
              <div key={i} className={`${cardBase} p-4`}>
                <p className="text-xs text-[var(--color-secondary)]">
                  {item.label}
                </p>
                <p className={`text-lg font-semibold ${item.color}`}>
                  {item.value}
                </p>
                {item.extra && (
                  <p className="text-xs mt-1 text-[var(--color-secondary)]">
                    {item.extra}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </ContentWrapper>
  );
}
