import React from "react";
import { Wallet, CreditCard, Receipt, Calendar } from "lucide-react";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";
import ContentWrapper from "@/components/shared/ContentWrapper";
import { useVendorFees } from "@/hooks/HomeHooks/AnalyticsHoooks/useFeeManagement";
import Spinner from "@/components/ui/Spinner";

export default function FeeManagement() {
  const { data, isLoading, isError } = useVendorFees();

  if (isLoading)
    return (
      <ContentWrapper>
        <Spinner />
      </ContentWrapper>
    );
  if (isError)
    return (
      <ContentWrapper>
        <p className="p-6 text-sm text-[var(--color-error)]">
          Failed to load fee data.
        </p>
      </ContentWrapper>
    );

  const {
    cashSaleFeeRate,
    creditSaleFeeRate,
    totalFeeAccumulated,
    feeSettledThisWeek,
    feeChargedPerOrder,
    weeklyFeeStatements,
    weeklyFeeSettlementNote,
  } = data;

  const metrics = [
    { label: "Cash Sale Fee Rate", value: `${cashSaleFeeRate}%`, icon: Wallet },
    {
      label: "Credit Sale Fee Rate",
      value: `${creditSaleFeeRate}%`,
      icon: CreditCard,
    },
    {
      label: "Total Fee Accumulated",
      value: `₹${totalFeeAccumulated.toFixed(2)}`,
      icon: Receipt,
    },
    {
      label: "Fee Settled This Week",
      value: `₹${feeSettledThisWeek.toFixed(2)}`,
      icon: Calendar,
    },
  ];

  return (
    <ContentWrapper>
      <div className="space-y-8 pt-4 pb-6">
        <VendorDashboardHeader
          title="Fee Management Dashboard"
          description="Overview of platform fees, fee rates, and weekly settlements"
        />

        {/* ================= METRICS ================= */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((item, i) => (
            <div
              key={i}
              className="bg-[var(--color-white)] border border-[var(--color-gray)]
                         rounded-xl p-4 sm:p-5 shadow-sm transition-all flex gap-3"
            >
              <div className="p-2 rounded-md bg-[var(--color-secondary)/10]">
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
            <h3 className="text-base sm:text-lg font-semibold">
              Fee Charged Per Order
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-xs sm:text-sm">
              <thead className="bg-[var(--color-black-hover)] sticky top-0 z-10 p-4">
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
                      className="py-2 sm:py-3 text-left font-semibold whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {feeChargedPerOrder.map((o) => (
                  <tr
                    key={o.orderId}
                    className="border-t border-[var(--color-gray)]"
                  >
                    <td className="p-5 whitespace-nowrap">{o.orderId}</td>

                    <td className="py-3 whitespace-nowrap">
                      <span
                        className="px-2 py-0.5 rounded-full text-[10px]
                                   bg-[var(--color-secondary)/10]
                                   text-[var(--color-secondary)]"
                      >
                        {o.paymentType}
                      </span>
                    </td>

                    <td className="py-3 whitespace-nowrap">
                      ₹{o.orderAmount.toFixed(2)}
                    </td>
                    <td className="py-3 whitespace-nowrap">{o.feeRate}%</td>
                    <td className="py-3 font-semibold whitespace-nowrap text-[var(--color-primary)]">
                      ₹{o.feeCharged.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ================= WEEKLY STATEMENTS ================= */}
        <section>
          <h3 className="text-base sm:text-lg font-semibold mb-3">
            Weekly Fee Statements
          </h3>

          <div className="space-y-3">
            {weeklyFeeStatements.map((w, i) => (
              <div
                key={i}
                className="flex flex-col sm:flex-row justify-between
                           bg-[var(--color-white)] border border-[var(--color-gray)]
                           rounded-xl p-4 shadow-sm gap-3"
              >
                <div>
                  <p className="font-semibold text-sm sm:text-base">{w.week}</p>
                  <p className="text-[10px] sm:text-xs text-[var(--color-secondary)]">
                    Orders: {w.orders} • Total Fee: ₹{w.totalFee.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= SETTLEMENT INFO ================= */}
        <section
          className="bg-[var(--color-black-hover)] border border-[var(--color-gray)]
                     rounded-xl sm:rounded-2xl p-4 sm:p-5"
        >
          <h3 className="text-base sm:text-lg font-semibold mb-2">
            Weekly Fee Settlement
          </h3>
          <p className="text-xs sm:text-sm leading-relaxed">
            {weeklyFeeSettlementNote}
          </p>
        </section>
      </div>
    </ContentWrapper>
  );
}
