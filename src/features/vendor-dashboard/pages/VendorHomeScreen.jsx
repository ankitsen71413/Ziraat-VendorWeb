import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Package,
  Users,
  Settings,
  HelpCircle,
  ArrowUpRight,
} from "lucide-react";

import TopHeader from "../components/DashboardHeader";
import ContentWrapper from "@/components/shared/ContentWrapper";
import CsCard from "@/components/shared/CsCard";

export default function VendorHomeScreen() {
  const navigate = useNavigate();

  const cards = [
    {
      title: "My Products",
      desc: "View, edit and manage your added products",
      icon: <Package size={22} />,
      path: "/products",
    },
    {
      title: "Customers",
      desc: "View your customer list and manage orders",
      icon: <Users size={22} />,
      path: "/VendorCustomerList",
    },
    {
      title: "Settings & Support",
      desc: "Update profile settings and get help",
      icon: <Settings size={22} />,
      path: "/vendorSettings",
    },
    {
      title: "Help Centre",
      desc: "Get assistance and contact support",
      icon: <HelpCircle size={22} />,
      path: "/vendor/help",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-black-hover)]/25">
      {/* Header */}
      <TopHeader />


      <ContentWrapper>
        <main className="flex-1 mt-5">
          <div className="space-y-6">
            {/* Title Section */}
            <CsCard paddingVertical={1.2} paddingHorizontal={1.2}>
              <h1 className="text-lg sm:text-2xl lg:text-3xl font-bold text-[var(--color-primary)]">
                Vendor Dashboard
              </h1>

              <p className="text-sm sm:text-base text-[var(--color-black)]/60 mt-2">
                Select an option to continue managing your store.
              </p>
            </CsCard>



            {/* ================== CARDS GRID ================== */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {cards.map((card, index) => (
                <CsCard
                  key={index}
                  onClick={() => navigate(card.path)}
                  paddingVertical={1.25}
                  paddingHorizontal={1.25}
                  className="
                    group
                    transition-all duration-300
                    hover:-translate-y-1
                    active:scale-[0.98]
                  "
                >
                  {/* Icon Row */}
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className="
                        h-12 w-12 sm:h-14 sm:w-14
                        rounded-2xl
                        bg-[var(--color-primary)]/10
                        flex items-center justify-center
                        text-[var(--color-primary)]
                        group-hover:bg-[var(--color-primary)]
                        group-hover:text-[var(--color-white)]
                        transition
                      "
                    >
                      {card.icon}
                    </div>

                    <div
                      className="
                        w-10 h-10 rounded-full
                        flex items-center justify-center
                        border border-[var(--color-gray)]
                        text-[var(--color-black)]/60
                        group-hover:bg-[var(--color-primary)]/10
                        group-hover:text-[var(--color-primary)]
                        transition
                      "
                    >
                      <ArrowUpRight size={18} />
                    </div>
                  </div>

                  {/* Text */}
                  <div className="mt-4">
                    <h2 className="text-base sm:text-lg font-bold text-[var(--color-black)]">
                      {card.title}
                    </h2>
                    <p className="text-sm text-[var(--color-black)]/60 mt-1 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </CsCard>
              ))}
            </div>

            {/* Footer */}
            <p className="text-center text-xs sm:text-sm text-[var(--color-black)]/50 pt-2">
              © {new Date().getFullYear()} Ziraat Vendor Panel. All rights reserved.
            </p>
          </div>
        </main>
      </ContentWrapper>
    </div>
  );
}
