import React from "react";
import reportsAnalytics from "@/data/reportsAnalytics.json";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";
import ContentWrapper from "@/components/shared/ContentWrapper";

export default function ReportAnalystic() {
  return (
    <ContentWrapper>
      <div className="p-3 sm:p-4 lg:p-6 space-y-6 sm:space-y-8">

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
            <h2 className="text-base sm:text-lg font-semibold text-[var(--color-black)]">
              Sales Report
            </h2>

            <div className="flex justify-between text-xs sm:text-sm">
              <span>Total Sales</span>
              <span className="font-semibold text-[var(--color-primary)]">
                {reportsAnalytics.salesReport.summary.totalSales}
              </span>
            </div>

            <div className="flex justify-between text-xs sm:text-sm">
              <span>Total Orders</span>
              <span className="font-semibold">
                {reportsAnalytics.salesReport.summary.totalOrders}
              </span>
            </div>

            <div className="flex justify-between text-xs sm:text-sm">
              <span>Regions Covered</span>
              <span className="font-semibold">
                {reportsAnalytics.salesReport.summary.regionsCovered}
              </span>
            </div>
          </div>

          {/* CREDIT AGEING */}
          <div
            className="bg-[var(--color-white)] border border-[var(--color-gray)]
                       rounded-xl p-4 sm:p-5 shadow-sm space-y-2 sm:space-y-3"
          >
            <h2 className="text-base sm:text-lg font-semibold text-[var(--color-black)]">
              Credit Ageing
            </h2>

            {reportsAnalytics.creditAgeingReport.map((item) => (
              <div
                key={item.range}
                className="flex justify-between items-center
                           border-b border-[var(--color-gray)]
                           pb-2 last:border-b-0 text-xs sm:text-sm"
              >
                <span>{item.range}</span>
                <span className="font-semibold text-[var(--color-secondary)]">
                  {item.outstandingAmount}
                </span>
              </div>
            ))}
          </div>

          {/* TAX REPORT */}
          <div
            className="bg-[var(--color-white)] border border-[var(--color-gray)]
                       rounded-xl p-4 sm:p-5 shadow-sm space-y-3 sm:space-y-4"
          >
            <h2 className="text-base sm:text-lg font-semibold text-[var(--color-black)]">
              Tax Report (GST)
            </h2>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
              <div>
                <p>Taxable Amount</p>
                <p className="font-semibold text-[var(--color-primary)]">
                  {reportsAnalytics.taxReport.taxableAmount}
                </p>
              </div>

              <div>
                <p>Total GST</p>
                <p className="font-semibold text-[var(--color-secondary)]">
                  {reportsAnalytics.taxReport.gstSummary.totalGst}
                </p>
              </div>

              <div>
                <p>CGST</p>
                <p className="font-semibold">
                  {reportsAnalytics.taxReport.gstSummary.cgst}
                </p>
              </div>

              <div>
                <p>SGST</p>
                <p className="font-semibold">
                  {reportsAnalytics.taxReport.gstSummary.sgst}
                </p>
              </div>
            </div>
          </div>

          {/* PRODUCT PERFORMANCE */}
          <div
            className="bg-[var(--color-white)] border border-[var(--color-gray)]
                       rounded-xl p-4 sm:p-5 shadow-sm space-y-2 sm:space-y-3"
          >
            <h2 className="text-base sm:text-lg font-semibold text-[var(--color-black)]">
              Product Performance
            </h2>

            {reportsAnalytics.productPerformance.map((item) => (
              <div
                key={item.productId}
                className="flex justify-between
                           border-b border-[var(--color-gray)]
                           pb-2 last:border-b-0 text-xs sm:text-sm"
              >
                <span>{item.productName}</span>
                <span className="font-semibold text-[var(--color-primary)]">
                  {item.revenue}
                </span>
              </div>
            ))}
          </div>

          {/* DELIVERY PERFORMANCE */}
          <div
            className="bg-[var(--color-white)] border border-[var(--color-gray)]
                       rounded-xl p-4 sm:p-5 shadow-sm space-y-2 sm:space-y-3 md:col-span-2"
          >
            <h2 className="text-base sm:text-lg font-semibold text-[var(--color-black)]">
              Delivery Performance
            </h2>

            <div className="flex justify-between text-xs sm:text-sm">
              <span>Total Deliveries</span>
              <span className="font-semibold">
                {reportsAnalytics.deliveryPerformance.totalDeliveries}
              </span>
            </div>

            <div className="flex justify-between text-xs sm:text-sm">
              <span>On-time</span>
              <span className="font-semibold text-[var(--color-primary)]">
                {reportsAnalytics.deliveryPerformance.onTimeDeliveries}
              </span>
            </div>

            <div className="flex justify-between text-xs sm:text-sm">
              <span>Delayed</span>
              <span className="font-semibold text-[var(--color-error)]">
                {reportsAnalytics.deliveryPerformance.delayedDeliveries}
              </span>
            </div>

            <div className="flex justify-between text-xs sm:text-sm">
              <span>Avg Delivery Time</span>
              <span className="font-semibold">
                {reportsAnalytics.deliveryPerformance.averageDeliveryTimeDays}
              </span>
            </div>
          </div>

        </div>
      </div>
    </ContentWrapper>
  );
}
