import React from "react";
import {
  Wallet,
  IndianRupee,
  CreditCard,
  AlertTriangle,
  FileText,
  Bell,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/Card";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";
import ContentWrapper from "@/components/shared/ContentWrapper";
import { usesalesManagement } from "@/hooks/HomeHooks/AnalyticsHoooks/useSalesManagement";
import Spinner from "@/components/ui/Spinner";

const inr = (amount) =>
  `₹${Number(amount).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const SalesManagement = () => {
  const { data, isLoading, isError } = usesalesManagement();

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
          Failed to load sales data.
        </div>
      </ContentWrapper>
    );
  }

  const kpis = [
    {
      icon: Wallet,
      label: "Cash Sales (Monthly)",
      value: inr(data.cashSalesMonthly),
    },
    {
      icon: CreditCard,
      label: "Credit Sales (Monthly)",
      value: inr(data.creditSalesMonthly),
    },
    {
      icon: IndianRupee,
      label: "Outstanding Credit",
      value: inr(data.outstandingCredit),
    },
    {
      icon: AlertTriangle,
      label: "Cash Discount Applied",
      value: inr(data.cashDiscountApplied),
    },
    {
      icon: FileText,
      label: "Invoices Generated",
      value: data.invoicesGenerated,
    },
  ];

  const creditClientStatus = [
    { name: "Within Limit", value: data.creditClientStatus.withinLimit },
    { name: "Near Limit", value: data.creditClientStatus.nearLimit },
    { name: "Over Limit", value: data.creditClientStatus.overLimit },
  ];

  return (
    <ContentWrapper>
      <div className="space-y-6 pt-4 pb-4">
        <VendorDashboardHeader
          title="Sales Management Dashboard (Cash + Credit)"
          description="A unified system to efficiently manage, track, and control both cash and credit sales from invoicing to settlement in one streamlined workflow."
        />

        {/* KPI GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
          {kpis.map((kpi, index) => {
            const Icon = kpi.icon;
            return (
              <Card
                key={index}
                className="bg-[var(--color-white)] border border-[var(--color-gray)] rounded-xl sm:rounded-2xl transition p-2 sm:p-4"
              >
                <div className="flex items-center gap-2">
                  <div className="p-0 rounded-md bg-[var(--color-primary)/10]">
                    <Icon size={16} className="text-[var(--color-primary)]" />
                  </div>
                  <span className="text-sm font-semibold">{kpi.label}</span>
                </div>
                <p className="text-md sm:text-md mt-2 text-[var(--color-secondary)]">
                  {kpi.value}
                </p>
              </Card>
            );
          })}
        </div>

        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* CASH SALES */}
          <Card className="rounded-xl sm:rounded-2xl shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs sm:text-sm flex items-center gap-2">
                <Wallet size={16} /> Cash Sales (Monthly)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                {data.cashSalesByMonth.map((item) => (
                  <li key={item.monthNumber} className="flex justify-between">
                    <span>{item.month}</span>
                    <span className="font-semibold">{inr(item.amount)}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* CREDIT SALES */}
          <Card className="rounded-xl sm:rounded-2xl shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs sm:text-sm flex items-center gap-2">
                <CreditCard size={16} /> Credit Sales (Monthly)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                {data.creditSalesByMonth.map((item) => (
                  <li key={item.monthNumber} className="flex justify-between">
                    <span>{item.month}</span>
                    <span className="font-semibold">{inr(item.amount)}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* CREDIT CLIENT STATUS */}
          <Card className="md:col-span-2 rounded-xl sm:rounded-2xl shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs sm:text-sm flex items-center gap-2">
                <AlertTriangle size={16} /> Credit Client Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                {creditClientStatus.map((item, index) => (
                  <li
                    key={index}
                    className="border rounded-lg p-3 sm:p-4 flex flex-col items-center"
                  >
                    <span className="text-[10px] sm:text-xs">{item.name}</span>
                    <span className="text-base sm:text-lg mt-1">
                      {item.value}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* CREDIT CLIENT TABLE */}
        <Card className="rounded-xl sm:rounded-2xl shadow-sm overflow-x-auto">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs sm:text-sm">
              Credit Client Tracking
            </CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full min-w-[640px] text-xs sm:text-sm">
              <thead className="bg-[var(--color-black-hover)]">
                <tr>
                  {[
                    "Client",
                    "Credit Limit",
                    "Outstanding",
                    "Overdue",
                    "Reminders",
                  ].map((h) => (
                    <th key={h} className="px-3 sm:px-4 py-2 text-center">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.creditClientTracking.map((c) => (
                  <tr key={c.customerId} className="border-t">
                    <td className="px-3 sm:px-4 py-3 font-semibold text-left">
                      {c.client}
                    </td>
                    <td className="px-3 sm:px-4 py-3 text-center">
                      {inr(c.creditLimit)}
                    </td>
                    <td className="px-3 sm:px-4 py-3 text-center">
                      {inr(c.outstanding)}
                    </td>
                    <td className="px-3 sm:px-4 py-3 text-center text-[var(--color-error)] font-semibold">
                      {inr(c.overdue)}
                    </td>
                    <td className="px-3 sm:px-4 py-3 flex items-center justify-center gap-1">
                      <Bell size={12} /> {c.reminders}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </ContentWrapper>
  );
};

export default SalesManagement;
