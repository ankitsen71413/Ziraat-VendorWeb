import React from "react";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";
import ContentWrapper from "@/components/shared/ContentWrapper";
import { useVendorReports } from "@/hooks/HomeHooks/AnalyticsHoooks/useReportsMangement";
import Spinner from "@/components/ui/Spinner";

export default function ReportAnalytic() {
  const { data, isLoading, isError } = useVendorReports();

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
          Failed to load reports.
        </p>
      </ContentWrapper>
    );

  const {
    salesReport,
    creditAgeing,
    taxReport,
    productPerformance,
    deliveryPerformance,
  } = data;

  return (
    <ContentWrapper>
      <div className="pt-3 pb-6 sm:pt-4 sm:pb-8 space-y-6 sm:space-y-8">
        <VendorDashboardHeader
          title="Reports & Analytics Dashboard"
          description="Comprehensive reports on sales, credit ageing, tax, product performance, and delivery metrics"
        />

        {/* ANALYTICS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* SALES REPORT */}
          <div
            className="bg-[var(--color-white)] border border-[var(--color-gray)]
                          rounded-xl p-4 sm:p-5 shadow-sm space-y-2 sm:space-y-3"
          >
            <h2 className="text-base sm:text-lg font-semibold">Sales Report</h2>

            <div className="flex justify-between text-xs sm:text-sm">
              <span>Total Sales</span>
              <span className="font-semibold text-[var(--color-primary)]">
                ₹{salesReport.totalSales.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between text-xs sm:text-sm">
              <span>Total Orders</span>
              <span className="font-semibold">{salesReport.totalOrders}</span>
            </div>

            <div className="flex justify-between text-xs sm:text-sm">
              <span>Regions Covered</span>
              <span className="font-semibold">
                {salesReport.regionsCovered}
              </span>
            </div>
          </div>

          {/* CREDIT AGEING */}
          <div
            className="bg-[var(--color-white)] border border-[var(--color-gray)]
                          rounded-xl p-4 sm:p-5 shadow-sm space-y-2 sm:space-y-3"
          >
            <h2 className="text-base sm:text-lg font-semibold">
              Credit Ageing
            </h2>

            {[
              { range: "0–30 Days", amount: creditAgeing.days0To30 },
              { range: "31–60 Days", amount: creditAgeing.days31To60 },
              { range: "61–90 Days", amount: creditAgeing.days61To90 },
            ].map((item) => (
              <div
                key={item.range}
                className="flex justify-between items-center
                           border-b border-[var(--color-gray)]
                           pb-2 last:border-b-0 text-xs sm:text-sm"
              >
                <span>{item.range}</span>
                <span className="font-semibold text-[var(--color-secondary)]">
                  ₹{item.amount.toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          {/* TAX REPORT */}
          <div
            className="bg-[var(--color-white)] border border-[var(--color-gray)]
                          rounded-xl p-4 sm:p-5 shadow-sm space-y-3 sm:space-y-4"
          >
            <h2 className="text-base sm:text-lg font-semibold">
              Tax Report (GST)
            </h2>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
              <div>
                <p>Taxable Amount</p>
                <p className="font-semibold text-[var(--color-primary)]">
                  ₹{taxReport.taxableAmount.toFixed(2)}
                </p>
              </div>

              <div>
                <p>Total GST</p>
                <p className="font-semibold text-[var(--color-secondary)]">
                  ₹{taxReport.totalGst.toFixed(2)}
                </p>
              </div>

              <div>
                <p>CGST</p>
                <p className="font-semibold">₹{taxReport.cgst.toFixed(2)}</p>
              </div>

              <div>
                <p>SGST</p>
                <p className="font-semibold">₹{taxReport.sgst.toFixed(2)}</p>
              </div>
            </div>
          </div>

          {/* PRODUCT PERFORMANCE */}
          <div
            className="bg-[var(--color-white)] border border-[var(--color-gray)]
                          rounded-xl p-4 sm:p-5 shadow-sm space-y-2 sm:space-y-3"
          >
            <h2 className="text-base sm:text-lg font-semibold">
              Product Performance
            </h2>

            {productPerformance.map((item) => (
              <div
                key={item.productName}
                className="flex justify-between
                           border-b border-[var(--color-gray)]
                           pb-2 last:border-b-0 text-xs sm:text-sm"
              >
                <span>{item.productName}</span>
                <span className="font-semibold text-[var(--color-primary)]">
                  ₹{item.revenue.toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          {/* DELIVERY PERFORMANCE */}
          <div
            className="bg-[var(--color-white)] border border-[var(--color-gray)]
                          rounded-xl p-4 sm:p-5 shadow-sm space-y-2 sm:space-y-3 md:col-span-2"
          >
            <h2 className="text-base sm:text-lg font-semibold">
              Delivery Performance
            </h2>

            <div className="flex justify-between text-xs sm:text-sm">
              <span>Total Deliveries</span>
              <span className="font-semibold">
                {deliveryPerformance.totalDeliveries}
              </span>
            </div>

            <div className="flex justify-between text-xs sm:text-sm">
              <span>On-time</span>
              <span className="font-semibold text-[var(--color-primary)]">
                {deliveryPerformance.onTime}
              </span>
            </div>

            <div className="flex justify-between text-xs sm:text-sm">
              <span>Delayed</span>
              <span className="font-semibold text-[var(--color-error)]">
                {deliveryPerformance.delayed}
              </span>
            </div>

            <div className="flex justify-between text-xs sm:text-sm">
              <span>Avg Delivery Time</span>
              <span className="font-semibold">
                {deliveryPerformance.averageDeliveryTimeDays} days
              </span>
            </div>
          </div>
        </div>
      </div>
    </ContentWrapper>
  );
}
