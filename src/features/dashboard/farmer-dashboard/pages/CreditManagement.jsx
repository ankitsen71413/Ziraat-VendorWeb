import React from "react";
import creditData from "@/data/creditManagementData.json";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";
import ContentWrapper from "@/components/shared/ContentWrapper";

export default function CreditManagement() {
  const {
    creditClientList = [],
    billingAndStatements = { individualBills: [] },
    paymentReminderSystem = { reminderRules: [] },
    settlementDiscountControls = {},
  } = creditData || {};

  const riskBadge = (risk) => {
    switch (risk) {
      case "RED":
        return "bg-[var(--color-error)] text-white";
      case "YELLOW":
        return "bg-[var(--color-secondary)] text-white";
      default:
        return "bg-[var(--color-primary)] text-white";
    }
  };

  const paymentStatusBadge = (status) =>
    status === "PAID"
      ? "bg-[var(--color-primary)] text-white"
      : "bg-[var(--color-secondary)] text-white";

  const formatOffset = (days) => {
    if (days === 0) return "Same Day";
    if (days > 0) return `+${days} Days`;
    return `${days} Days`;
  };

  const cardBase =
    "bg-white border border-[var(--color-gray)] rounded-xl  transition-all";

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
            {creditClientList.map((client) => (
              <div key={client.id} className={`${cardBase} p-4`}>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold">{client.buyerName}</p>
                    <p className="text-xs text-[var(--color-secondary)]">
                      Vendor Code • {client.vendorCode}
                    </p>
                  </div>

                  <span
                    className={`py-0.5 px-2 rounded-full text-xs font-semibold ${riskBadge(
                      client.riskCategory,
                    )}`}
                  >
                    {client.riskCategory}
                  </span>
                </div>

                <div className="mt-4 rounded-lg p-3 bg-[var(--color-black-hover)]">
                  <p className="text-xs text-[var(--color-secondary)]">
                    Credit Limit
                  </p>
                  <p className="text-lg font-semibold text-[var(--color-primary)]">
                    ₹{client.creditLimit.toLocaleString()} {client.currency}
                  </p>
                </div>

                <div className="mt-3 flex justify-between text-xs text-[var(--color-secondary)]">
                  <span>From: {client.validFrom}</span>
                  <span>Till: {client.validTill}</span>
                </div>

                <p className="mt-2 text-xs text-[var(--color-secondary)]">
                  Status:
                  <span className="font-medium ml-2 text-[var(--color-black)]">
                    {client.status}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* BILLING */}
        <section className={`${cardBase}`}>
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
                {billingAndStatements.individualBills.map((bill) => (
                  <tr
                    key={bill.invoiceId}
                    className="border-t border-[var(--color-gray)]"
                  >
                    <td className="px-4 py-3">{bill.buyerName}</td>
                    <td className="px-4 py-3 font-medium">{bill.invoiceId}</td>

                    <td className="px-4 py-3 text-xs">
                      <div>Invoice: {bill.invoiceDate}</div>
                      <div>Due: {bill.dueDate}</div>
                    </td>

                    <td className="px-4 py-3 font-semibold">
                      ₹{bill.amount.toLocaleString()} {bill.currency}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`py-0.5 px-2 rounded-full text-xs font-semibold ${paymentStatusBadge(
                          bill.paymentStatus,
                        )}`}
                      >
                        {bill.paymentStatus}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-xs">
                      {bill.settlementMode.join(", ")}
                    </td>

                    <td className="px-4 py-3 flex gap-2 text-xs">
                      {bill.actions?.pdfDownload && (
                        <button className="text-[var(--color-primary)]">
                          PDF
                        </button>
                      )}
                      {bill.actions?.shareViaWhatsApp && (
                        <button className="text-[var(--color-secondary)]">
                          WhatsApp
                        </button>
                      )}
                      {bill.actions?.shareViaSMS && <button>SMS</button>}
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
            {paymentReminderSystem.reminderRules.map((rule, i) => (
              <div key={i} className={`${cardBase} p-4`}>
                <div className="flex justify-between mb-2">
                  <p className="font-semibold text-sm">
                    {rule.trigger.replaceAll("_", " ")}
                  </p>

                  <span className="py-0.5 px-2 rounded-full text-xs bg-[var(--color-black-hover)]">
                    {formatOffset(rule.offsetDays)}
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
                  {rule.messageType.map((type) => (
                    <span
                      key={type}
                      className="py-0.5 px-2 rounded-md text-xs bg-[var(--color-black-hover)]"
                    >
                      {type}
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
                value: settlementDiscountControls.enabled ? "N/A" : "N/A",
                color: settlementDiscountControls.enabled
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
                value: `${settlementDiscountControls.discountValidityDays ?? 0} Days`,
                extra: `Auto Deduction: ${
                  settlementDiscountControls.autoDeduction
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
