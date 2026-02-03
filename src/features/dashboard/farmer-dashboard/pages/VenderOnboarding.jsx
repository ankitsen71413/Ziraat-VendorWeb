import React from "react";
import { Building2, MapPin, Truck, Users } from "lucide-react";

import vendorData from "@/data/vendorOnboardingData.json";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";
import ContentWrapper from "@/components/shared/ContentWrapper";
import useIsMobile from "@/hooks/useInMobile";

export default function VendorOnboarding() {
  // const isMobile = useIsMobile();
  const {
    kpis,
    onboardingTrend,
    kycCompletionTrend,
    deliveryCapacityByZone,
    warehouseDistribution,
    vendors,
  } = vendorData;

  return (
    <ContentWrapper>
      <div className="space-y-6 pt-4 pb-4">
        <VendorDashboardHeader
          title="Vendor Onboarding Dashboard"
          description="Track vendor growth, onboarding progress, assets, and delivery capacity"
        />

        {/* KPI CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: "Active Vendors",
              value: kpis.activeVendors,
              Icon: Building2,
            },
            {
              label: "Operational Zones",
              value: kpis.operationalZones,
              Icon: MapPin,
            },
            {
              label: "Delivery Vehicles",
              value: kpis.deliveryVehicles,
              Icon: Truck,
            },
            { label: "Delivery Staff", value: kpis.deliveryStaff, Icon: Users },
          ].map((item, index) => (
            <div
              key={index}
              className="rounded-xl border bg-white p-4 sm:p-5 shadow-sm
                         hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-3 rounded-lg bg-[var(--color-secondary)/10] shrink-0">
                  <item.Icon className="w-6 h-6 text-[var(--color-secondary)]" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-[var(--color-black)] truncate">
                    {item.label}
                  </p>
                  <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-black)] truncate">
                    {item.value}
                  </h2>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* INSIGHT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {[
            {
              title: "Vendor Onboarding (Monthly)",
              data: onboardingTrend,
              keyLabel: "month",
              valueLabel: "vendors",
            },
            {
              title: "KYC Completion Rate",
              data: kycCompletionTrend,
              keyLabel: "month",
              valueLabel: "rate",
              suffix: "%",
            },
            {
              title: "Vehicles by Zone",
              data: deliveryCapacityByZone,
              keyLabel: "zone",
              valueLabel: "vehicles",
            },
            {
              title: "Warehouses by Location",
              data: warehouseDistribution,
              keyLabel: "location",
              valueLabel: "count",
            },
          ].map((card, index) => (
            <div
              key={index}
              className="rounded-xl border bg-white p-4 sm:p-6 shadow-sm hover:shadow-md transition overflow-hidden"
            >
              <h3 className="font-semibold text-sm mb-4 truncate">
                {card.title}
              </h3>

              <ul className="space-y-3 text-sm">
                {card.data.map((item, i) => (
                  <li
                    key={i}
                    className="flex justify-between items-center gap-4"
                  >
                    <span className="text-[var(--color-black)] truncate">
                      {item[card.keyLabel]}
                    </span>
                    <span className="font-medium whitespace-nowrap text-[var(--color-black)]">
                      {item[card.valueLabel]}
                      {card.suffix || ""}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* TABLE */}
        <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
          <div className="p-4 sm:p-5 border-b">
            <h3 className="text-lg font-semibold">
              Vendor Assets & Delivery Teams
            </h3>
            <p className="text-xs text-[var(--color-black)] mt-1">
              Overview of infrastructure and KYC readiness
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-sm">
              <thead className="bg-[var(--color-gray)]/60">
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
                      className="py-3 text-left text-xs font-semibold text-[var(--color-black)] whitespace-nowrap"
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {vendors.map((vendor, index) => {
                  const isVerified = Object.values(vendor.kyc).every(
                    (v) => v === "Verified",
                  );

                  return (
                    <tr
                      key={index}
                      className="border-t hover:bg-[var(--color-gray)]/40 transition"
                    >
                      <td className="py-3 sm:py-4 whitespace-nowrap">
                        {vendor.vendorCode}
                      </td>
                      <td className="py-3 sm:py-4 font-medium whitespace-nowrap">
                        {vendor.vendorName}
                      </td>
                      <td className="py-3 sm:py-4 whitespace-nowrap">
                        {vendor.territory}
                      </td>
                      <td className="py-3 sm:py-4 whitespace-nowrap">
                        {vendor.warehouses.length}
                      </td>
                      <td className="py-3 sm:py-4 whitespace-nowrap">
                        {vendor.deliveryTeam.drivers}
                      </td>
                      <td className="py-3 sm:py-4 whitespace-nowrap">
                        {vendor.deliveryTeam.vehicles}
                      </td>
                      <td className="py-3 sm:py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold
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
      </div>
    </ContentWrapper>
  );
}
