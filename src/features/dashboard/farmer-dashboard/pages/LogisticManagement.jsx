import React from "react";
import {
  Truck,
  Clock,
  CheckCircle,
  XCircle,
  Camera,
  PenTool,
  MapPin,
} from "lucide-react";
import deliveryData from "@/data/deliveryLogistics.json";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";

const iconMap = {
  Clock,
  Truck,
  CheckCircle,
  XCircle,
  Camera,
  PenTool,
};

export default function DeliveryLogisticsManagement() {
  const { deliveryMetrics, deliveryRoute, deliveryTrend } = deliveryData;

  return (
    <div className="p-3 sm:p-4 lg:p-6 space-y-6 sm:space-y-8 ">

      <VendorDashboardHeader title="Logistic Management Dashboard" description="Oversee delivery metrics, routes, and daily delivery summaries"/>

      {/* METRICS */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
        {deliveryMetrics.map((metric) => {
          const Icon = iconMap[metric.icon];

          return (
            <div
              key={metric.id}
              className="bg-[var(--color-white)] border border-[var(--color-gray)]
                         rounded-xl p-4 sm:p-5 shadow-sm hover:shadow-md transition
                         flex items-start gap-3"
            >
              <div className="p-2 rounded-md bg-[var(--color-secondary)/10]">
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--color-secondary)]" />
              </div>

              <div>
                <p className="text-[10px] sm:text-xs text-[var(--color-black)]">
                  {metric.label}
                </p>
                <p className="text-base sm:text-lg font-semibold text-[var(--color-black)]">
                  {metric.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ROUTE INFO */}
      <div
        className="bg-[var(--color-white)] border border-[var(--color-gray)]
                   rounded-xl sm:rounded-2xl shadow-sm p-4 sm:p-5"
      >
        <div className="flex items-center gap-2 mb-3 sm:mb-4">
          <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--color-secondary)]" />
          <h3 className="text-sm sm:text-base font-semibold text-[var(--color-black)]">
            {deliveryRoute.title}
          </h3>
        </div>

        <div
          className="h-32 sm:h-40 flex items-center justify-center text-xs sm:text-sm
                     text-[var(--color-black)]
                     border border-dashed border-[var(--color-gray)]
                     rounded-lg bg-[var(--color-black-hover)] text-center px-3"
        >
          {deliveryRoute.description}
        </div>
      </div>

      {/* DAILY DELIVERY SUMMARY */}
      <div
        className="bg-[var(--color-white)] border border-[var(--color-gray)]
                   rounded-xl sm:rounded-2xl shadow-sm p-4 sm:p-5"
      >
        <h3 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base text-[var(--color-black)]">
          Daily Delivery Summary
        </h3>

        <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
          {deliveryTrend.map((item, index) => (
            <li
              key={index}
              className="flex justify-between
                         border-b border-[var(--color-gray)]
                         pb-2 last:border-b-0"
            >
              <span>{item.day}</span>
              <span className="font-semibold">
                {item.delivered} Delivered
              </span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}
