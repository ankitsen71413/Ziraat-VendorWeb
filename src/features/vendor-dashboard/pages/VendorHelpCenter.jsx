import { useState } from "react";
import { Rocket, CreditCard, Settings, Headphones } from "lucide-react";

import TopHeader from "../components/DashboardHeader";
import Sidebar from "../components/Sidebar";
import HelpCategoryCard from "../components/HelpCategoryCard";
import HelpArticleCard from "../components/HelpArticleCard";
import SecondarySearchBar from "@/components/shared/SecondarySearchBar";
import VendorFaq from "../components/VendorFaq";
import HelpArticleModal from "../components/HelpArticleModal";
import CsCard from "@/components/shared/CsCard";
import ContentWrapper from "@/components/shared/ContentWrapper";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";

export default function VendorHelpCenter() {
  const [openModal, setOpenModal] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);

  const articles = [
    {
      title: "How to onboard as a vendor",
      content: [
        "Sign up with your business email",
        "Complete your vendor profile",
        "Upload required documents",
        "Wait for approval within 24–48 hours",
      ],
    },
    {
      title: "Understanding vendor payouts",
      content: [
        "Payouts are processed weekly or based on policy",
        "Check payout status in Vendor Wallet",
        "Download invoices from payout history",
      ],
    },
    {
      title: "Managing product inventory",
      content: [
        "Go to Products → Inventory",
        "Update your stock quantity anytime",
        "Enable low stock alerts",
      ],
    },
    {
      title: "Fix common upload errors",
      content: [
        "Use JPG/PNG format only",
        "Compress image size before upload",
        "Try again with stable internet",
        "Contact support if issue continues",
      ],
    },
  ];

  const handleSearch = (query) => {
    console.log("Search query:", query);
  };

  return (
    <div className="min-h-screen flex bg-[var(--color-white)] overflow-x-hidden">
      <div className="flex-1 flex flex-col overflow-x-hidden">
        <ContentWrapper>
        <main className="flex-1 w-full overflow-y-auto overflow-x-hidden px-4 sm:px-6 lg:px-10 py-5 sm:py-8">
  
            {/* HERO */}
            <section className="rounded-xl text-[var(--color-black)]">
              <div className="py-4 sm:py-6 text-center">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 text-[var(--color-black)]">
                  How can we help you?
                </h1>

                <p className="text-sm sm:text-base text-[var(--color-black)] max-w-xl mx-auto">
                  Search for guides, FAQs, or common vendor issues and get quick
                  solutions.
                </p>

                <div className="mt-5 sm:mt-6 max-w-2xl mx-auto w-full">
                  <SecondarySearchBar
                    placeholder="Search for guides, FAQs, or issues"
                    onSearch={handleSearch}
                    className="w-full"
                  />
                </div>
              </div>
            </section>

            {/* CATEGORIES */}
            <section className="mt-8 sm:mt-10">
              <h2 className="text-2xl sm:text-3xl font-bold mb-5 sm:mb-6 text-[var(--color-black)]">
                Check out our guide categories
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                <CsCard>
                  <HelpCategoryCard
                    title="Getting Started"
                    description="Create account, setup store, publish products."
                    icon={<Rocket />}
                  />
                </CsCard>

                <CsCard>
                  <HelpCategoryCard
                    title="Orders & Payments"
                    description="Orders, invoices, refunds & payouts."
                    icon={<CreditCard />}
                  />
                </CsCard>

                <CsCard>
                  <HelpCategoryCard
                    title="Performance"
                    description="System updates, policy changes & feature enhancements."
                    icon={<Settings />}
                  />
                </CsCard>

                <CsCard>
                  <HelpCategoryCard
                    title="Support & Issues"
                    description="Troubleshooting and vendor support."
                    icon={<Headphones />}
                  />
                </CsCard>
              </div>
            </section>

            {/* ARTICLES */}
            <section className="mt-10 sm:mt-12">
              <h2 className="text-2xl sm:text-3xl font-bold mb-5 sm:mb-6 text-[var(--color-black)]">
                Popular Help Articles
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {articles.map((article, index) => (
                  <CsCard key={index}>
                    <HelpArticleCard
                      title={article.title}
                      onClick={() => {
                        setSelectedArticle(article);
                        setOpenModal(true);
                      }}
                    />
                  </CsCard>
                ))}
              </div>
            </section>

            {/* FAQ */}
            <section className="mt-10 sm:mt-12">
              <VendorFaq />
            </section>

            {/* SUPPORT */}
            <section className="mt-10 sm:mt-12 bg-[var(--color-white)] rounded-xl p-5 sm:p-7 lg:p-8">
              <div className="text-center">
                <h3 className="text-2xl sm:text-3xl font-bold mb-2 text-[var(--color-black)]">
                  Still need help?
                </h3>
                <p className="text-[var(--color-black)] mb-6 text-sm sm:text-base">
                  Our support team is available 24/7. Choose the best way to reach us.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mt-6">
                <CsCard>
                  <div className="border border-[var(--color-black)] rounded-xl p-5 sm:p-6 hover:bg-[var(--color-black-hover)] transition">
                    <h4 className="font-semibold text-lg mb-2 text-[var(--color-black)]">
                      Live Chat
                    </h4>
                    <p className="text-sm text-[var(--color-black)] mb-4">
                      Chat instantly with our support team for quick help.
                    </p>
                    <button className="w-full bg-[var(--color-secondary)] hover:bg-[var(--color-secondary-hover)] text-[var(--color-white)] py-3 rounded-lg font-medium">
                      Start Chat
                    </button>
                  </div>
                </CsCard>

                <CsCard>
                  <div className="border border-[var(--color-black)] rounded-xl p-5 sm:p-6 hover:bg-[var(--color-black-hover)] transition">
                    <h4 className="font-semibold text-lg mb-2 text-[var(--color-black)]">
                      Email Support
                    </h4>
                    <p className="text-sm text-[var(--color-black)] mb-4">
                      Send us your issue and we’ll respond within 24 hours.
                    </p>
                    <button className="w-full border border-[var(--color-secondary)] text-[var(--color-secondary)] py-3 rounded-lg font-medium hover:bg-[var(--color-secondary)] hover:text-[var(--color-white)] transition">
                      Send Email
                    </button>
                  </div>
                </CsCard>

                <CsCard>
                  <div className="border border-[var(--color-black)] rounded-xl p-5 sm:p-6 hover:bg-[var(--color-black-hover)] transition">
                    <h4 className="font-semibold text-lg mb-2 text-[var(--color-black)]">
                      Need Personalized Help?
                    </h4>
                    <p className="text-sm text-[var(--color-black)] mb-4">
                      Tell us what went wrong and we’ll guide you step by step.
                    </p>
                    <button className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-white)] py-3 rounded-lg font-medium">
                      Get Help Now
                    </button>
                  </div>
                </CsCard>
              </div>

              <div className="mt-8">
                <CsCard>
                  <div className="flex flex-col md:flex-row justify-between gap-3 bg-[var(--color-black-hover)] rounded-xl p-4 sm:p-5">
                    <p className="text-sm text-[var(--color-black)]">
                      Average response time:{" "}
                      <span className="font-semibold">10–30 minutes</span>
                    </p>
                    <p className="text-sm text-[var(--color-black)]">
                      Vendor support priority available for verified vendors
                    </p>
                  </div>
                </CsCard>
              </div>
            </section>

            <HelpArticleModal
              open={openModal}
              onClose={() => setOpenModal(false)}
              article={selectedArticle}
            />
          </main>
        </ContentWrapper>
      </div>
    </div>
  );
}
