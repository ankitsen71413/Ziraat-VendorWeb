
import TopHeader from "../components/DashboardHeader";
import { useNavigate } from "react-router-dom";
import {
  Package,
  Users,
  Settings,
  HelpCircle,
  Sparkles,
  Package2Icon,
} from "lucide-react";
import ContentWrapper from "@/components/shared/ContentWrapper";
import MobileVendorTabs from "../components/MobileVendorTabs";
import PageWrapper from "@/components/shared/VendorWrapper";

export default function VendorHomeScreen() {
  const navigate = useNavigate();

  const cards = [
    {
      title: "All Products",
      desc: "Browse all available products and add to your store",
      icon: <Package size={22} />,
      path: "/AllProductList",
      badge: "Explore",
    },
    {
      title: "My Products",
      desc: "View, edit and manage your added products",
      icon: <Package2Icon size={22} />,
      path: "/AddedProducts",
      badge: "Manage",
    },
    {
      title: "Customers",
      desc: "View your customer list and manage orders",
      icon: <Users size={22} />,
      path: "/VendorCustomerList",
      badge: "People",
    },
    {
      title: "Settings & Support",
      desc: "Update profile settings and get help",
      icon: <Settings size={22} />,
      path: "/vendorSettings",
      badge: "Update",
    },
    {
      title: "Help Centre",
      desc: "Get assistance and contact support",
      icon: <HelpCircle size={22} />,
      path: "/HelpCenter",
      badge: "Support",
    },
  ];

  return (
     <PageWrapper>
    <div className="min-h-screen flex flex-col bg-[var(--color-black-hover)]/10">
      <TopHeader />

      <ContentWrapper>
        {/* pb-24: Mobile tabs ke liye space */}
        <main className="flex-1 py-6 sm:py-8 pb-24 md:pb-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* ================= HERO ================= */}
            {/*  Mobile pe horizontally + vertically center */}
            <div
              className="
                flex items-center justify-center
                min-h-[70vh] md:min-h-0
                text-center md:text-left
              "
            >
              <div className="w-full flex flex-col items-center md:items-start">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-primary)] border border-[var(--color-primary)]/20">
                  <Sparkles size={18} className="text-[var(--color-white)]" />
                  <span className="text-xs font-semibold text-[var(--color-white)]">
                    Ziraat Vendor Panel
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-black)] mt-4 leading-tight">
                  Vendor Dashboard
                </h1>

                <p className="text-sm sm:text-base text-[var(--color-black)]/60 mt-2 max-w-2xl leading-relaxed mx-auto md:mx-0">
                  Select an option below to manage your products, customers and
                  store settings with ease.
                </p>
              </div>
            </div>

            {/* ================= CARDS GRID ================= */}
            {/* MOBILE PE HIDE, SIRF DESKTOP/TABLET PE SHOW */}
            <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {cards.map((card, index) => (
                <button
                  key={index}
                  onClick={() => navigate(card.path)}
                  className="
                    group w-full text-left
                    rounded-3xl
                    border border-[var(--color-gray)]
                    bg-[var(--color-white)]
                    p-6
                    shadow-sm
                    transition-all duration-300
                    hover:shadow-xl hover:-translate-y-1
                    hover:border-[var(--color-primary)]/40
                    active:scale-[0.98]
                    focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/25
                    h-full
                  "
                >
                  <div className="h-full flex flex-col">
                    {/* Top Row */}
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div
                        className="
                          h-10 w-10
                          rounded-2xl
                          bg-[var(--color-primary)]
                          text-[var(--color-white)]
                          flex items-center justify-center
                          shrink-0
                        "
                      >
                        {card.icon}
                      </div>

                      {/* Title + Badge */}
                      <div className="flex-1">
                        <h2 className="text-base sm:text-lg font-bold text-[var(--color-black)] group-hover:text-[var(--color-primary)] transition">
                          {card.title}
                        </h2>

                        <span
                          className="
                            inline-flex mt-1
                            px-3 py-1 rounded-full
                            text-xs font-semibold
                            border border-[var(--color-gray)]
                            bg-[var(--color-black-hover)]
                            text-[var(--color-black)]
                            group-hover:border-[var(--color-primary)]
                            group-hover:text-[var(--color-primary)]
                            transition
                          "
                        >
                          {card.badge}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="mt-4 flex-1">
                      <p className="text-sm text-[var(--color-black)]leading-relaxed line-clamp-2">
                        {card.desc}
                      </p>
                    </div>

                    {/* Footer */}
                    <div className="mt-6">
                      <div className="h-[1px] w-full bg-[var(--color-gray)]" />
                      <p className="mt-3 text-xs font-semibold text-[var(--color-primary)]">
                        Tap to open →
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Footer */}
            <p className="text-center text-xs sm:text-sm text-[var(--color-black)]/50 pt-2">
              © {new Date().getFullYear()} Ziraat Vendor Panel. All rights
              reserved.
            </p>
          </div>
        </main>
      </ContentWrapper>

     
      <MobileVendorTabs />
    </div>
     </PageWrapper>
  );
}
