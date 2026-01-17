import React from "react";
import creditData from "@/data/creditManagementData.json";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";

export default function CreditManagement() {
  /* ================= SAFE DESTRUCTURING ================= */
  const {
    creditClientList = [],
    billingAndStatements = { individualBills: [] },
    paymentReminderSystem = { reminderRules: [] },
    settlementDiscountControls = {},
  } = creditData || {};

  /* ================= HELPERS ================= */
  const riskColor = (risk) => {
    switch (risk) {
      case "RED":
        return "text-[var(--color-error)]";
      case "YELLOW":
        return "text-[var(--color-secondary)]";
      default:
        return "text-[var(--color-primary)]";
    }
  };

  const formatOffset = (days) => {
    if (days === 0) return "Same Day";
    if (days > 0) return `+${days} Days`;
    return `${days} Days`;
  };

  return (
    <div className="p-3 sm:p-4 lg:p-6 space-y-6 sm:space-y-8">

      <VendorDashboardHeader title="Credit Management Dashboard" description="Manage credit clients, billing, payment reminders, and settlement discounts"/>

      {/* CREDIT CLIENT LIST */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {creditClientList.map((client) => (
          <div
            key={client.id}
            className="bg-[var(--color-white)] border border-[var(--color-gray)]
                       rounded-xl p-4 sm:p-5 shadow-sm
                       hover:bg-[var(--color-black-hover)] transition"
          >
            <p className="font-semibold text-sm sm:text-base text-[var(--color-black)]">
              {client.buyerName}
            </p>

            <div className="mt-2 space-y-1 text-[10px] sm:text-xs text-[var(--color-black)]">
              <p>Vendor Code: {client.vendorCode}</p>
              <p>
                Credit Limit: ₹{client.creditLimit.toLocaleString()}{" "}
                {client.currency}
              </p>
              <p>Valid From: {client.validFrom}</p>
              <p>Valid Till: {client.validTill}</p>
              <p>Status: {client.status}</p>
            </div>

            <p
              className={`mt-3 font-semibold text-xs sm:text-sm ${riskColor(
                client.riskCategory
              )}`}
            >
              Risk Category: {client.riskCategory}
            </p>
          </div>
        ))}
      </div>

      {/* BILLING & STATEMENTS */}
      <div
        className="bg-[var(--color-white)] border border-[var(--color-gray)]
                   rounded-xl sm:rounded-2xl shadow-sm"
      >
        <div className="p-4 sm:p-5 border-b border-[var(--color-gray)]">
          <h3 className="text-base sm:text-lg font-semibold text-[var(--color-black)]">
            Billing & Statements
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-xs sm:text-sm">
            <thead className="bg-[var(--color-black-hover)] sticky top-0 z-10">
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
                    className="px-3 sm:px-4 py-2 sm:py-3 text-left whitespace-nowrap"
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
                             hover:bg-[var(--color-black-hover)] transition"
                >
                  <td className="px-3 sm:px-4 py-3 whitespace-nowrap">
                    {bill.buyerName}
                  </td>

                  <td className="px-3 sm:px-4 py-3 whitespace-nowrap">
                    {bill.invoiceId}
                  </td>

                  <td className="px-3 sm:px-4 py-3 text-[10px] sm:text-xs">
                    <div>Invoice: {bill.invoiceDate}</div>
                    <div>Due: {bill.dueDate}</div>
                  </td>

                  <td className="px-3 sm:px-4 py-3 whitespace-nowrap">
                    ₹{bill.amount.toLocaleString()} {bill.currency}
                  </td>

                  <td className="px-3 sm:px-4 py-3">
                    <span
                      className={`font-semibold text-xs sm:text-sm ${
                        bill.paymentStatus === "PAID"
                          ? "text-[var(--color-primary)]"
                          : "text-[var(--color-secondary)]"
                      }`}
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
      </div>

      {/* PAYMENT REMINDER RULES */}
      <div
        className="bg-[var(--color-white)] border border-[var(--color-gray)]
                   rounded-xl sm:rounded-2xl shadow-sm p-4 sm:p-5"
      >
        <h3 className="text-base sm:text-lg font-semibold text-[var(--color-black)] mb-3 sm:mb-4">
          Payment Reminder Rules
        </h3>

        <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm">
          {paymentReminderSystem.reminderRules.map((rule, i) => (
            <li
              key={i}
              className="border-b border-[var(--color-gray)] pb-3"
            >
              <p className="font-medium">
                {rule.trigger.replaceAll("_", " ")}
              </p>

              <p className="text-[10px] sm:text-xs text-[var(--color-secondary)]">
                Offset: {formatOffset(rule.offsetDays)}
              </p>

              {rule.penaltyApplicable && (
                <p className="text-[10px] sm:text-xs text-[var(--color-error)]">
                  Penalty Applicable
                </p>
              )}

              <p className="text-[10px] sm:text-xs">
                Channels: {rule.messageType.join(", ")}
              </p>
            </li>
          ))}
        </ul>
      </div>

      {/* SETTLEMENT DISCOUNT CONTROLS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="bg-[var(--color-white)] border border-[var(--color-gray)]
                        rounded-xl p-4 shadow-sm">
          <p className="text-[10px] sm:text-xs">Discount Enabled</p>
          <p className="text-base sm:text-lg font-semibold text-[var(--color-primary)]">
            {settlementDiscountControls.enabled ? "Yes" : "No"}
          </p>
        </div>

        <div className="bg-[var(--color-white)] border border-[var(--color-gray)]
                        rounded-xl p-4 shadow-sm">
          <p className="text-[10px] sm:text-xs">Discount Percentage</p>
          <p className="text-base sm:text-lg font-semibold text-[var(--color-secondary)]">
            {settlementDiscountControls.discountPercentage ?? 0}%
          </p>
        </div>

        <div className="bg-[var(--color-white)] border border-[var(--color-gray)]
                        rounded-xl p-4 shadow-sm">
          <p className="text-[10px] sm:text-xs">Validity Window</p>
          <p className="text-base sm:text-lg font-semibold text-[var(--color-primary)]">
            {settlementDiscountControls.discountValidityDays ?? 0} Days
          </p>

          <p className="text-[10px] sm:text-xs mt-1">
            Auto Deduction:{" "}
            {settlementDiscountControls.autoDeduction
              ? "Enabled"
              : "Disabled"}
          </p>
        </div>
      </div>
    </div>
  );
}
