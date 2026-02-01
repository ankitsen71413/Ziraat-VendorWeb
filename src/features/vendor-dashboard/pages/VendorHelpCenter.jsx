import { useState } from "react";
import { Rocket, CreditCard, Settings, Headphones } from "lucide-react";

import HelpCategoryCard from "../components/HelpCategoryCard";
import HelpArticleCard from "../components/HelpArticleCard";
import VendorFaq from "../components/VendorFaq";
import HelpArticleModal from "../components/HelpArticleModal";

import SecondarySearchBar from "@/components/shared/SecondarySearchBar";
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
          {/* ✅ MOBILE-ONLY BACK HEADER (TITLE KEPT) */}
          <div className="block lg:hidden">
            <VendorDashboardHeader
              title="Help Center"
              description="Guides, FAQs, and vendor support"
            />
          </div>

          <main className="flex-1 w-full overflow-y-auto overflow-x-hidden px-4 sm:px-6 lg:px-10 py-5 sm:py-8">
            {/* HERO */}
            <section className="rounded-xl text-[var(--color-black)]">
              <div className="py-4 sm:py-6 text-center">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3">
                  How can we help you?
                </h1>

                <p className="text-sm sm:text-base max-w-xl mx-auto">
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
              <h2 className="text-2xl sm:text-3xl font-bold mb-5 sm:mb-6">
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
                    description="System updates, policies & enhancements."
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
              <h2 className="text-2xl sm:text-3xl font-bold mb-5 sm:mb-6">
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
            <section className="mt-10 sm:mt-12 rounded-xl p-5 sm:p-7 lg:p-8">
              <div className="text-center">
                <h3 className="text-2xl sm:text-3xl font-bold mb-2">
                  Still need help?
                </h3>
                <p className="mb-6 text-sm sm:text-base">
                  Our support team is available 24/7.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                <CsCard>
                  <div className="border rounded-xl p-6">
                    <h4 className="font-semibold text-lg mb-2">Live Chat</h4>
                    <p className="text-sm mb-4">
                      Chat instantly with our support team.
                    </p>
                    <button className="w-full bg-[var(--color-secondary)] text-white py-3 rounded-lg">
                      Start Chat
                    </button>
                  </div>
                </CsCard>

                <CsCard>
                  <div className="border rounded-xl p-6">
                    <h4 className="font-semibold text-lg mb-2">Email Support</h4>
                    <p className="text-sm mb-4">
                      We’ll respond within 24 hours.
                    </p>
                    <button className="w-full border border-[var(--color-secondary)] text-[var(--color-secondary)] py-3 rounded-lg">
                      Send Email
                    </button>
                  </div>
                </CsCard>

                <CsCard>
                  <div className="border rounded-xl p-6">
                    <h4 className="font-semibold text-lg mb-2">
                      Personalized Help
                    </h4>
                    <p className="text-sm mb-4">
                      Get step-by-step guidance.
                    </p>
                    <button className="w-full bg-[var(--color-primary)] text-white py-3 rounded-lg">
                      Get Help Now
                    </button>
                  </div>
                </CsCard>
              </div>
            </section>

            {/* MODAL */}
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
