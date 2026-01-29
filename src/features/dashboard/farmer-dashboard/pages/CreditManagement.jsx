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
        return "bg-[var(--color-error)] text-[var(--color-white)]";
      case "YELLOW":
        return "bg-[var(--color-secondary)] text-[var(--color-white)]";
      default:
        return "bg-[var(--color-primary)] text-[var(--color-white)]";
    }
  };

  const paymentStatusBadge = (status) =>
    status === "PAID"
      ? "bg-[var(--color-primary)] text-[var(--color-white)]"
      : "bg-[var(--color-secondary)] text-[var(--color-white)]";

  const formatOffset = (days) => {
    if (days === 0) return "Same Day";
    if (days > 0) return `+${days} Days`;
    return `${days} Days`;
  };

  return (
    <ContentWrapper>
      <div className="space-y-8 px-4 sm:px-6 lg:px-8 pt-4 pb-6 ">

        <VendorDashboardHeader
          title="Credit Management Dashboard"
          description="Manage credit clients, billing, payment reminders, and settlement discounts"
        />

        {/* ================= CREDIT CLIENTS ================= */}
        <section>
          <h3 className="text-base sm:text-lg font-semibold mb-4">
            Credit Clients
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {creditClientList.map((client) => (
              <div
                key={client.id}
                className="bg-[var(--color-white)] border border-[var(--color-gray)]
                           rounded-xl p-4 sm:p-5 shadow-sm
                           hover:shadow-md hover:-translate-y-[2px]
                           transition-all"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-sm sm:text-base">
                      {client.buyerName}
                    </p>
                    <p className="text-[10px] sm:text-xs text-[var(--color-secondary)]">
                      Vendor Code • {client.vendorCode}
                    </p>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${riskBadge(
                      client.riskCategory
                    )}`}
                  >
                    {client.riskCategory} RISK
                  </span>
                </div>

                <div
                  className="mt-4 rounded-lg p-3
                             bg-[var(--color-black-hover)]"
                >
                  <p className="text-[10px] sm:text-xs text-[var(--color-secondary)]">
                    Credit Limit
                  </p>
                  <p className="text-base sm:text-lg font-semibold text-[var(--color-primary)]">
                    ₹{client.creditLimit.toLocaleString()} {client.currency}
                  </p>
                </div>

                <div className="mt-3 flex justify-between text-[10px] sm:text-xs text-[var(--color-secondary)]">
                  <span>From: {client.validFrom}</span>
                  <span>Till: {client.validTill}</span>
                </div>

                <p className="mt-2 text-[10px] sm:text-xs text-[var(--color-secondary)]">
                  Status:{" "}
                  <span className="font-medium text-[var(--color-black)]">
                    {client.status}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= BILLING & STATEMENTS ================= */}
        <section
          className="bg-[var(--color-white)] border border-[var(--color-gray)]
                     rounded-xl sm:rounded-2xl shadow-sm"
        >
          <div className="p-4 sm:p-5 border-b border-[var(--color-gray)]">
            <h3 className="text-base sm:text-lg lg:text-xl font-semibold">
              Billing & Statements
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-xs sm:text-sm">
              <thead className="bg-[var(--color-black-hover)] sticky top-0">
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
                    <th
                      key={h}
                      className="px-3 sm:px-4 py-2 sm:py-3
                                 text-left font-semibold whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {billingAndStatements.individualBills.map((bill) => (
                  <tr
                    key={bill.invoiceId}
                    className="border-t border-[var(--color-gray)]
                               hover:bg-[var(--color-black-hover)]
                               transition"
                  >
                    <td className="px-3 sm:px-4 py-3 whitespace-nowrap">
                      {bill.buyerName}
                    </td>

                    <td className="px-3 sm:px-4 py-3 whitespace-nowrap font-medium">
                      {bill.invoiceId}
                    </td>

                    <td className="px-3 sm:px-4 py-3 text-[10px] sm:text-xs">
                      <div>Invoice: {bill.invoiceDate}</div>
                      <div>Due: {bill.dueDate}</div>
                    </td>

                    <td className="px-3 sm:px-4 py-3 whitespace-nowrap font-semibold">
                      ₹{bill.amount.toLocaleString()} {bill.currency}
                    </td>

                    <td className="px-3 sm:px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${paymentStatusBadge(
                          bill.paymentStatus
                        )}`}
                      >
                        {bill.paymentStatus}
                      </span>
                    </td>

                    <td className="px-3 sm:px-4 py-3 text-[10px] sm:text-xs">
                      {bill.settlementMode.join(", ")}
                    </td>

                    <td className="px-3 sm:px-4 py-3 flex flex-wrap gap-2 text-[10px] sm:text-xs">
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
                      {bill.actions?.shareViaSMS && (
                        <button className="text-[var(--color-black)]">
                          SMS
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ================= PAYMENT REMINDERS ================= */}
        <section
          className="bg-[var(--color-white)] border border-[var(--color-gray)]
                     rounded-xl sm:rounded-2xl shadow-sm p-4 sm:p-5"
        >
          <h3 className="text-base sm:text-lg lg:text-xl font-semibold mb-4">
            Payment Reminder Rules
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {paymentReminderSystem.reminderRules.map((rule, i) => (
              <div
                key={i}
                className="border border-[var(--color-gray)]
                           rounded-xl p-4 shadow-sm
                           hover:shadow-md hover:-translate-y-[2px]
                           transition-all bg-[var(--color-white)]"
              >
                <div className="flex justify-between items-center mb-2">
                  <p className="font-semibold text-sm">
                    {rule.trigger.replaceAll("_", " ")}
                  </p>

                  <span
                    className="px-2 py-0.5 rounded-full text-[10px]
                               bg-[var(--color-black-hover)]"
                  >
                    {formatOffset(rule.offsetDays)}
                  </span>
                </div>

                {rule.penaltyApplicable && (
                  <span
                    className="inline-block mb-2 px-2 py-0.5 rounded-full
                               text-[10px]
                               bg-[var(--color-error)/10]
                               text-[var(--color-error)] font-medium"
                  >
                    Penalty Applicable
                  </span>
                )}

                <div>
                  <p className="text-[10px] sm:text-xs text-[var(--color-secondary)] mb-1">
                    Channels
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {rule.messageType.map((type) => (
                      <span
                        key={type}
                        className="px-2 py-0.5 rounded-md
                                   text-[10px]
                                   bg-[var(--color-black-hover)]"
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= SETTLEMENT DISCOUNTS ================= */}
        <section>
          <h3 className="text-base sm:text-lg font-semibold mb-4">
            Settlement Discount Controls
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div
              className="bg-[var(--color-white)] border border-[var(--color-gray)]
                         rounded-xl p-4 sm:p-5 shadow-sm"
            >
              <p className="text-[10px] sm:text-xs text-[var(--color-secondary)]">
                Discount Enabled
              </p>
              <p
                className={`text-base sm:text-lg font-semibold ${
                  settlementDiscountControls.enabled
                    ? "text-[var(--color-primary)]"
                    : "text-[var(--color-secondary)]"
                }`}
              >
                {settlementDiscountControls.enabled ? "Yes" : "No"}
              </p>
            </div>

            <div
              className="bg-[var(--color-white)] border border-[var(--color-gray)]
                         rounded-xl p-4 sm:p-5 shadow-sm"
            >
              <p className="text-[10px] sm:text-xs text-[var(--color-secondary)]">
                Discount Percentage
              </p>
              <p className="text-base sm:text-lg font-semibold text-[var(--color-secondary)]">
                {settlementDiscountControls.discountPercentage ?? 0}%
              </p>
            </div>

            <div
              className="bg-[var(--color-white)] border border-[var(--color-gray)]
                         rounded-xl p-4 sm:p-5 shadow-sm"
            >
              <p className="text-[10px] sm:text-xs text-[var(--color-secondary)]">
                Validity Window
              </p>
              <p className="text-base sm:text-lg font-semibold text-[var(--color-primary)]">
                {settlementDiscountControls.discountValidityDays ?? 0} Days
              </p>

              <p className="text-[10px] sm:text-xs mt-1 text-[var(--color-secondary)]">
                Auto Deduction:{" "}
                {settlementDiscountControls.autoDeduction
                  ? "Enabled"
                  : "Disabled"}
              </p>
            </div>
          </div>
        </section>

      </div>
    </ContentWrapper>
  );
}
