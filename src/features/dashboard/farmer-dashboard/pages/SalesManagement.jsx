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
import salesData from "@/data/salesManagementData.json";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";

const iconMap = {
  Wallet,
  IndianRupee,
  CreditCard,
  AlertTriangle,
  FileText,
};

const SalesManagement = () => {
  const {
    kpis,
    cashSalesTrend,
    creditSalesTrend,
    creditClientStatus,
    creditClients,
  } = salesData;

  return (
    <div className="p-3 sm:p-4 lg:p-6 space-y-6 sm:space-y-8">

     <VendorDashboardHeader
  title="Sales Management Dashboard (Cash + Credit)"
  description="A unified system to efficiently manage, track, and control both cash and
          credit sales from invoicing to settlement in one streamlined workflow."/>
   

      {/* KPI GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-5">
        {kpis.map((kpi, index) => {
          const Icon = iconMap[kpi.icon];
          return (
            <Card
              key={index}
              className="bg-[var(--color-white)] border border-[var(--color-gray)]
                         rounded-xl sm:rounded-2xl shadow-sm hover:shadow-md transition p-3 sm:p-4"
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="p-2 rounded-md bg-[var(--color-primary)/10]">
                  <Icon size={16} className="text-[var(--color-primary)]" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[var(--color-black)]">
                  {kpi.label}
                </span>
              </div>

              <p className="text-lg sm:text-xl font-bold mt-2 text-[var(--color-secondary)]">
                {kpi.value}
              </p>
            </Card>
          );
        })}
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

        {/* CASH SALES */}
        <Card className="bg-[var(--color-white)] border border-[var(--color-gray)]
                          rounded-xl sm:rounded-2xl shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs sm:text-sm font-semibold flex items-center gap-2 text-[var(--color-black)]">
              <Wallet size={16} /> Cash Sales (Monthly)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              {cashSalesTrend.map((item, index) => (
                <li key={index} className="flex justify-between">
                  <span>{item.month}</span>
                  <span className="font-semibold">
                    ₹{item.value.toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* CREDIT SALES */}
        <Card className="bg-[var(--color-white)] border border-[var(--color-gray)]
                          rounded-xl sm:rounded-2xl shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs sm:text-sm font-semibold flex items-center gap-2 text-[var(--color-black)]">
              <CreditCard size={16} /> Credit Sales (Monthly)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              {creditSalesTrend.map((item, index) => (
                <li key={index} className="flex justify-between">
                  <span>{item.month}</span>
                  <span className="font-semibold">
                    ₹{item.value.toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* CREDIT CLIENT STATUS */}
        <Card className="bg-[var(--color-white)] border border-[var(--color-gray)]
                          rounded-xl sm:rounded-2xl shadow-sm md:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs sm:text-sm font-semibold flex items-center gap-2 text-[var(--color-black)]">
              <AlertTriangle size={16} /> Credit Client Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              {creditClientStatus.map((item, index) => (
                <li
                  key={index}
                  className="border border-[var(--color-gray)]
                             rounded-lg p-3 sm:p-4 flex flex-col items-center"
                >
                  <span className="text-[10px] sm:text-xs">
                    {item.name}
                  </span>
                  <span className="text-base sm:text-lg font-bold text-[var(--color-secondary)] mt-1">
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* CREDIT CLIENT TABLE */}
      <Card className="bg-[var(--color-white)] border border-[var(--color-gray)]
                        rounded-xl sm:rounded-2xl shadow-sm overflow-x-auto">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs sm:text-sm font-semibold text-[var(--color-black)]">
            Credit Client Tracking
          </CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full min-w-[700px] text-xs sm:text-sm">
            <thead className="bg-[var(--color-black-hover)] sticky top-0 z-10">
              <tr>
                {[
                  "Client",
                  "Credit Limit",
                  "Outstanding",
                  "Overdue",
                  "Reminders",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-3 sm:px-4 py-2 sm:py-3 text-center whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {creditClients.map((c, i) => (
                <tr
                  key={i}
                  className="border-t border-[var(--color-gray)]
                             hover:bg-[var(--color-black-hover)] transition"
                >
                  <td className="px-3 sm:px-4 py-3 font-semibold text-left whitespace-nowrap">
                    {c.client}
                  </td>
                  <td className="px-3 sm:px-4 py-3 text-center">
                    ₹{c.limit.toLocaleString()}
                  </td>
                  <td className="px-3 sm:px-4 py-3 text-center">
                    ₹{c.outstanding.toLocaleString()}
                  </td>
                  <td className="px-3 sm:px-4 py-3 text-center text-[var(--color-error)] font-semibold">
                    ₹{c.overdue.toLocaleString()}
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
  );
};

export default SalesManagement;
