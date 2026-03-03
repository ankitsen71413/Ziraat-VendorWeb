import React from "react";
import financialDashboardData from "@/data/financialDashboardData.json";

export default function FinancialDashboard() {
  return (
    <div className="p-6 space-y-8 ">
      {/* Header */}
      <div>
        <h1 className="text-2xl  text-[var(--color-black)]">
          Financial Dashboard
        </h1>
        <p className="text-[var(--color-black)] mt-1">
          Overview of vendor financials, settlements, and bank details.
        </p>
      </div>

      {/* Vendor Financials */}
      <section className="border border-[var(--color-gray)] rounded-lg p-4">
        <h2 className="text-xl font-semibold text-[var(--color-black)]">
          Vendor Financials
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="flex justify-between items-center border border-[var(--color-gray)] rounded-md p-3">
            <span className="text-[var(--color-black)]">Total Sales</span>
            <span className="font-semibold text-[var(--color-primary)]">
              {financialDashboardData.vendorFinancials.totalSales}
            </span>
          </div>

          <div className="flex justify-between items-center border border-[var(--color-gray)] rounded-md p-3">
            <span className="text-[var(--color-black)]">
              Payable to Vendor (After Fees)
            </span>
            <span className="font-semibold text-[var(--color-primary)]">
              {financialDashboardData.vendorFinancials.payableToVendor}
            </span>
          </div>

          <div className="flex justify-between items-center border border-[var(--color-gray)] rounded-md p-3">
            <span className="text-[var(--color-black)]">Platform Fees</span>
            <span className="font-semibold text-[var(--color-secondary)]">
              {financialDashboardData.vendorFinancials.platformFees}
            </span>
          </div>

          <div className="flex justify-between items-center border border-[var(--color-gray)] rounded-md p-3">
            <span className="text-[var(--color-black)]">
              Discounts Provided
            </span>
            <span className="font-semibold text-[var(--color-secondary)]">
              {financialDashboardData.vendorFinancials.discountsProvided}
            </span>
          </div>

          <div className="flex justify-between items-center border border-[var(--color-gray)] rounded-md p-3 md:col-span-2">
            <span className="text-[var(--color-black)]">
              Outstanding Credit Receivables
            </span>
            <span className="font-semibold text-[var(--color-primary)]">
              {
                financialDashboardData.vendorFinancials
                  .outstandingCreditReceivables
              }
            </span>
          </div>
        </div>

        <p className="mt-3 text-sm text-[var(--color-black)]">
          {financialDashboardData.vendorFinancials.settlementHistoryNote}
        </p>
      </section>

      {/* Weekly Settlements */}
      <section className="border border-[var(--color-gray)] rounded-lg p-4">
        <h2 className="text-xl font-semibold text-[var(--color-black)]">
          Weekly Settlements
        </h2>

        <p className="mt-2 text-[var(--color-black)]">
          {financialDashboardData.weeklySettlements.description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="flex justify-between items-center border border-[var(--color-gray)] rounded-md p-3">
            <span className="text-[var(--color-black)]">Cash Sale Payout</span>
            <span className="font-semibold text-[var(--color-primary)]">
              {financialDashboardData.weeklySettlements.cashSalePayout}
            </span>
          </div>

          <div className="flex justify-between items-center border border-[var(--color-gray)] rounded-md p-3">
            <span className="text-[var(--color-black)]">
              Credit Sale Payout
            </span>
            <span className="font-semibold text-[var(--color-primary)]">
              {financialDashboardData.weeklySettlements.creditSalePayout}
            </span>
          </div>

          <div className="flex justify-between items-center border border-[var(--color-gray)] rounded-md p-3">
            <span className="text-[var(--color-black)]">
              Platform Fee Deductions
            </span>
            <span className="font-semibold text-[var(--color-secondary)]">
              {financialDashboardData.weeklySettlements.platformFeeDeductions}
            </span>
          </div>

          <div className="flex justify-between items-center border border-[var(--color-gray)] rounded-md p-3">
            <span className="text-[var(--color-black)]">
              Settlement Discount Adjustments
            </span>
            <span className="font-semibold text-[var(--color-secondary)]">
              {
                financialDashboardData.weeklySettlements
                  .settlementDiscountAdjustments
              }
            </span>
          </div>
        </div>

        <button className="mt-4 px-4 py-2 rounded-md bg-[var(--color-primary)] text-[var(--color-black)] hover:opacity-90 transition">
          Download Settlement PDF
        </button>
      </section>

      {/* Bank Details & Settlement Logs */}
      <section className="border border-[var(--color-gray)] rounded-lg p-4">
        <h2 className="text-xl font-semibold text-[var(--color-black)]">
          Bank Details & Settlement Logs
        </h2>

        <ul className="mt-3 list-disc list-inside text-[var(--color-black)]">
          {financialDashboardData.bankAndSettlementLogs.features.map(
            (item, index) => (
              <li key={index}>{item}</li>
            ),
          )}
        </ul>

        <div className="mt-4 flex gap-3">
          <button className="px-4 py-2 rounded-xl bg-[var(--color-primary)] text-[var(--color-black)] hover:opacity-90 transition">
            Manage Bank Accounts
          </button>
          <button className="px-4 py-2 rounded-xl bg-[var(--color-secondary)] text-[var(--color-black)] hover:opacity-90 transition">
            View Settlement Logs
          </button>
        </div>
      </section>
    </div>
  );
}
