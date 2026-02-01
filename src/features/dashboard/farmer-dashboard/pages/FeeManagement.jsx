import React from "react";
import feeData from "@/data/feeData.json";
import {
  Wallet,
  CreditCard,
  Receipt,
  Calendar,
  Download,
} from "lucide-react";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";
import ContentWrapper from "@/components/shared/ContentWrapper";

export default function FeeManagement() {
  const metrics = [
    {
      label: feeData.feeRates.cash.label,
      value: feeData.feeRates.cash.rate,
      icon: Wallet,
    },
    {
      label: feeData.feeRates.credit.label,
      value: feeData.feeRates.credit.rate,
      icon: CreditCard,
    },
    {
      label: "Total Fee Accumulated",
      value: feeData.summary.totalFeeAccumulated,
      icon: Receipt,
    },
    {
      label: "Fee Settled This Week",
      value: feeData.summary.weeklyFeeSettled,
      icon: Calendar,
    },
  ];

  return (
    <ContentWrapper>
      <div className="space-y-8 px-4 sm:px-6 lg:px-8 pt-4 pb-6">

        <VendorDashboardHeader
          title="Fee Management Dashboard"
          description="Overview of platform fees, fee rates, and weekly settlements"
        />

        {/* ================= METRICS ================= */}
        <section className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((item, i) => (
            <div
              key={i}
              className="bg-[var(--color-white)] border border-[var(--color-gray)]
                         rounded-xl p-4 sm:p-5 shadow-sm
                         hover:shadow-md hover:-translate-y-[2px]
                         transition-all flex gap-3"
            >
              <div
                className="p-2 rounded-md
                           bg-[var(--color-secondary)/10]"
              >
                <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--color-secondary)]" />
              </div>

              <div>
                <p className="text-[10px] sm:text-xs text-[var(--color-secondary)]">
                  {item.label}
                </p>
                <p className="text-base sm:text-lg font-semibold text-[var(--color-black)] mt-1">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* ================= FEE PER ORDER ================= */}
        <section
          className="bg-[var(--color-white)] border border-[var(--color-gray)]
                     rounded-xl sm:rounded-2xl shadow-sm"
        >
          <div className="p-4 sm:p-5 border-b border-[var(--color-gray)]">
            <h3 className="text-base sm:text-lg font-semibold text-[var(--color-black)]">
              Fee Charged Per Order
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-xs sm:text-sm">
              <thead className="bg-[var(--color-black-hover)] sticky top-0 z-10">
                <tr>
                  {[
                    "Order ID",
                    "Payment Type",
                    "Order Amount",
                    "Fee Rate",
                    "Fee Charged",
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
                {feeData.orders.map((o, i) => (
                  <tr
                    key={i}
                    className="border-t border-[var(--color-gray)]
                               hover:bg-[var(--color-black-hover)]
                               transition"
                  >
                    <td className="px-3 sm:px-4 py-3 whitespace-nowrap">
                      {o.orderId}
                    </td>

                    <td className="px-3 sm:px-4 py-3 whitespace-nowrap">
                      <span
                        className="px-2 py-0.5 rounded-full text-[10px]
                                   bg-[var(--color-secondary)/10]
                                   text-[var(--color-secondary)]"
                      >
                        {o.paymentType}
                      </span>
                    </td>

                    <td className="px-3 sm:px-4 py-3 whitespace-nowrap">
                      ₹{o.orderAmount}
                    </td>

                    <td className="px-3 sm:px-4 py-3 whitespace-nowrap">
                      {o.feeRate}
                    </td>

                    <td
                      className="px-3 sm:px-4 py-3 font-semibold whitespace-nowrap
                                 text-[var(--color-primary)]"
                    >
                      ₹{o.feeCharged}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ================= WEEKLY STATEMENTS ================= */}
        <section>
          <h3 className="text-base sm:text-lg font-semibold text-[var(--color-black)] mb-3">
            Weekly Fee Statements
          </h3>

          <div className="space-y-3">
            {feeData.weeklyStatements.map((w, i) => (
              <div
                key={i}
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center
                           bg-[var(--color-white)] border border-[var(--color-gray)]
                           rounded-xl p-4 shadow-sm gap-3
                           hover:shadow-md transition"
              >
                <div>
                  <p className="font-semibold text-sm sm:text-base text-[var(--color-black)]">
                    {w.week}
                  </p>
                  <p className="text-[10px] sm:text-xs text-[var(--color-secondary)]">
                    Orders: {w.totalOrders} • Total Fee: {w.totalFee}
                  </p>
                </div>

                <button
                  className="flex items-center gap-1 text-xs sm:text-sm
                             text-[var(--color-secondary)]
                             hover:underline"
                >
                  <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                  Download
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ================= SETTLEMENT INFO ================= */}
        <section
          className="bg-[var(--color-black-hover)] border border-[var(--color-gray)]
                     rounded-xl sm:rounded-2xl p-4 sm:p-5"
        >
          <h3 className="text-base sm:text-lg font-semibold text-[var(--color-black)] mb-2">
            Weekly Fee Settlement
          </h3>
          <p className="text-xs sm:text-sm  leading-relaxed">
            Platform fees are applied per order based on payment type (cash or
            credit) and are automatically settled weekly against vendor payouts.
            Each weekly statement provides a transparent breakdown of collected
            and settled fees.
          </p>
        </section>

      </div>
    </ContentWrapper>
  );
}
