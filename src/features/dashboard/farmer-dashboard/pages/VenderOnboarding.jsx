import React from "react";
import {
  Building2,
  MapPin,
  Truck,
  Users,
} from "lucide-react";

import vendorData from "@/data/vendorOnboardingData.json";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";

export default function VendorOnboarding() {
  const {
    kpis,
    onboardingTrend,
    kycCompletionTrend,
    deliveryCapacityByZone,
    warehouseDistribution,
    vendors,
  } = vendorData;

  return (
    <div className="p-3 sm:p-4 lg:p-6 space-y-6 sm:space-y-8">
<VendorDashboardHeader
  title="Vendor Onboarding Dashboard"
  description="Overview of vendors, onboarding trends, assets, and delivery capacity"
/>
       {/* KPI CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[
          { label: "Active Vendors", value: kpis.activeVendors, Icon: Building2 },
          { label: "Operational Zones", value: kpis.operationalZones, Icon: MapPin },
          { label: "Delivery Vehicles", value: kpis.deliveryVehicles, Icon: Truck },
          { label: "Delivery Staff", value: kpis.deliveryStaff, Icon: Users },
        ].map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 p-4 sm:p-5 rounded-lg border bg-[var(--color-white)]
                       shadow-sm hover:shadow-md transition"
          >
            <div className="p-2 sm:p-3 rounded-md bg-[var(--color-secondary)/10]">
              <item.Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--color-secondary)]" />
            </div>

            <div>
              <p className="text-[11px] sm:text-xs text-gray-600">
                {item.label}
              </p>
              <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-[var(--color-black)]">
                {item.value}
              </h2>
            </div>
          </div>
        ))}
      </div>

      {/* INSIGHT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">

        {/* ONBOARDING */}
        <div className="p-4 sm:p-6 rounded-lg border bg-[var(--color-white)] shadow-sm">
          <h3 className="font-semibold mb-3 text-xs sm:text-sm">
            Vendor Onboarding (Monthly)
          </h3>
          <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
            {onboardingTrend.map((item, index) => (
              <li key={index} className="flex justify-between">
                <span>{item.month}</span>
                <span className="font-medium">{item.vendors}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* KYC */}
        <div className="p-4 sm:p-6 rounded-lg border bg-[var(--color-white)] shadow-sm">
          <h3 className="font-semibold mb-3 text-xs sm:text-sm">
            KYC Completion Rate (%)
          </h3>
          <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
            {kycCompletionTrend.map((item, index) => (
              <li key={index} className="flex justify-between">
                <span>{item.month}</span>
                <span className="font-medium">{item.rate}%</span>
              </li>
            ))}
          </ul>
        </div>

        {/* VEHICLES */}
        <div className="p-4 sm:p-6 rounded-lg border bg-[var(--color-white)] shadow-sm">
          <h3 className="font-semibold mb-3 text-xs sm:text-sm">
            Vehicles by Zone
          </h3>
          <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
            {deliveryCapacityByZone.map((item, index) => (
              <li key={index} className="flex justify-between">
                <span>{item.zone}</span>
                <span className="font-medium">{item.vehicles}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* WAREHOUSES */}
        <div className="p-4 sm:p-6 rounded-lg border bg-[var(--color-white)] shadow-sm">
          <h3 className="font-semibold mb-3 text-xs sm:text-sm">
            Warehouses by Location
          </h3>
          <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
            {warehouseDistribution.map((item, index) => (
              <li key={index} className="flex justify-between">
                <span>{item.location}</span>
                <span className="font-medium">{item.count}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* TABLE */}
      <div className="rounded-lg border bg-[var(--color-white)] shadow-sm overflow-x-auto">
        <div className="p-4 sm:p-6 border-b">
          <h3 className="text-base sm:text-lg font-semibold">
            Vendor Assets & Delivery Teams
          </h3>
        </div>

        <table className="w-full min-w-[800px] text-xs sm:text-sm">
          <thead className="bg-[var(--color-gray)] sticky top-0 z-10">
            <tr>
              {[
                "Vendor Code",
                "Vendor Name",
                "Territory",
                "Warehouses",
                "Drivers",
                "Vehicles",
                "KYC Status",
              ].map((head) => (
                <th
                  key={head}
                  className="px-3 sm:px-6 py-2 sm:py-3 text-left whitespace-nowrap"
                >
                  {head}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {vendors.map((vendor, index) => {
              const isVerified = Object.values(vendor.kyc).every(
                (v) => v === "Verified"
              );

              return (
                <tr
                  key={index}
                  className="border-t hover:bg-[var(--color-gray)] transition"
                >
                  <td className="px-3 sm:px-6 py-3 whitespace-nowrap">
                    {vendor.vendorCode}
                  </td>
                  <td className="px-3 sm:px-6 py-3 font-medium whitespace-nowrap">
                    {vendor.vendorName}
                  </td>
                  <td className="px-3 sm:px-6 py-3 whitespace-nowrap">
                    {vendor.territory}
                  </td>
                  <td className="px-3 sm:px-6 py-3">
                    {vendor.warehouses.length}
                  </td>
                  <td className="px-3 sm:px-6 py-3">
                    {vendor.deliveryTeam.drivers}
                  </td>
                  <td className="px-3 sm:px-6 py-3">
                    {vendor.deliveryTeam.vehicles}
                  </td>
                  <td className="px-3 sm:px-6 py-3">
                    <span
                      className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full
                        text-[10px] sm:text-xs font-semibold
                        ${
                          isVerified
                            ? "bg-[var(--color-primary)] text-white"
                            : "bg-[var(--color-secondary)] text-white"
                        }`}
                    >
                      {isVerified ? "Verified" : "Pending"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
}
