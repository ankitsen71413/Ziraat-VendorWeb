import TopHeader from "../components/DashboardHeader";
import ContentWrapper from "@/components/shared/ContentWrapper";
import { useNavigate } from "react-router-dom";
import { Settings, HelpCircle, ChevronLeft } from "lucide-react";
import MobileVendorTabs from "../components/MobileVendorTabs";

export default function VendorMenuScreen() {
  const navigate = useNavigate();

  const menuItems = [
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
      path: "/HelpCenter",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-black-hover)]/10">
      <TopHeader />

      <ContentWrapper>
        <main className="flex-1 py-6 sm:py-8 pb-24 md:pb-8">
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Header Row */}
          

            {/* Menu List */}
            <div className="space-y-4">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => navigate(item.path)}
                  className="
                    w-full text-left
                    rounded-3xl
                    border border-[var(--color-gray)]
                    bg-[var(--color-white)]
                    p-5
                    shadow-sm
                    transition-all duration-300
                    hover:shadow-lg hover:-translate-y-[2px]
                    active:scale-[0.98]
                  "
                >
                  <div className="flex items-start gap-4">
                    <div className="h-11 w-11 rounded-2xl bg-[var(--color-primary)] text-[var(--color-white)] flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>

                    <div className="flex-1">
                      <h2 className="text-base font-bold text-[var(--color-black)]">
                        {item.title}
                      </h2>
                      <p className="text-sm text-[var(--color-black)]/60 mt-1">
                        {item.desc}
                      </p>

                      <p className="text-xs font-semibold text-[var(--color-primary)] mt-3">
                        Open →
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </main>
      </ContentWrapper>

      {/* Mobile Tabs */}
      <MobileVendorTabs />
    </div>
  );
}
