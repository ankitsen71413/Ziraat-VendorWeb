import { useState } from "react";
import { Rocket, CreditCard, Settings, Headphones } from "lucide-react";

import ContentWrapper from "@/components/shared/ContentWrapper";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";
import HelpCategoryCard from "../../dashboard/components/HelpCategoryCard";
import HelpArticleCard from "../../dashboard/components/HelpArticleCard";
import VendorFaq from "../../dashboard/components/VendorFaq";
import HelpArticleModal from "../../dashboard/components/HelpArticleModal";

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
    // {
    //   title: "Fix common upload errors",
    //   content: [
    //     "Use JPG/PNG format only",
    //     "Compress image size before upload",
    //     "Try again with stable internet",
    //     "Contact support if issue continues",
    //   ],
    // },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-white)]">
      <ContentWrapper>
        <div className="block lg:hidden">
          <VendorDashboardHeader
            title="Help Center"
            description="Guides, FAQs, and vendor support"
          />
        </div>

        <main className="pt-6 lg:pb-20">
          {/* HERO */}
          <section className="text-center mb-12">
            <h1 className="text-3xl lg:text-4xl mb-3">How can we help you?</h1>

            <p className="text-sm sm:text-base max-w-xl mx-auto text-gray-500">
              Search for guides, FAQs, or common vendor issues and get quick
              solutions.
            </p>
          </section>

          {/* CATEGORIES */}
          <section className="mb-16">
            <h2 className="text-2xl sm:text-3xl text-center mb-8">
              Check out our guide categories
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
              {[
                {
                  title: "Getting Started",
                  description: "Create account, setup store, publish products.",
                  icon: <Rocket />,
                },
                {
                  title: "Orders & Payments",
                  description: "Orders, invoices, refunds & payouts.",
                  icon: <CreditCard />,
                },
                {
                  title: "Performance",
                  description: "System updates, policies & enhancements.",
                  icon: <Settings />,
                },
                {
                  title: "Support & Issues",
                  description: "Troubleshooting and vendor support.",
                  icon: <Headphones />,
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="
                    h-full
                    hover:-translate-y-1 transition-all duration-300 cs-card
                  "
                >
                  <HelpCategoryCard {...item} />
                </div>
              ))}
            </div>
          </section>

          {/* ARTICLES */}
          <section className="mb-16">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-semibold mb-2">
                Popular Help Articles
              </h2>

              <p className="text-sm text-gray-500 max-w-xl mx-auto">
                Quick answers to the most common vendor questions
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {articles.map((article, index) => (
                <div
                  key={index}
                  className="
                    h-full 
                    hover:-translate-y-1 transition-all duration-300
                  "
                >
                  <HelpArticleCard
                    title={article.title}
                    onClick={() => {
                      setSelectedArticle(article);
                      setOpenModal(true);
                    }}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16">
            <VendorFaq />
          </section>

          {/* SUPPORT */}
          <section className="mb-10">
            <div className="text-center mb-8">
              <h3 className="text-2xl sm:text-3xl mb-2">Still need help?</h3>

              <p className="text-sm text-gray-500">
                Our support team is available 24/7.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Live Chat", button: "Start Chat", primary: true },
                { title: "Email Support", button: "Send Email" },
                {
                  title: "Personalized Help",
                  button: "Get Help Now",
                  primary: true,
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="
                    bg-white cs-card
                    hover:-translate-y-1 transition-all duration-300
                    p-6
                  "
                >
                  <h4 className="font-semibold text-lg mb-2">{item.title}</h4>

                  <p className="text-sm mb-4 text-gray-500">
                    Get fast assistance from our team.
                  </p>

                  <button
                    className={`w-full py-3 rounded-lg ${
                      item.primary
                        ? "bg-[var(--color-primary)] text-white"
                        : "border border-[var(--color-secondary)] text-[var(--color-secondary)]"
                    }`}
                  >
                    {item.button}
                  </button>
                </div>
              ))}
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
  );
}
