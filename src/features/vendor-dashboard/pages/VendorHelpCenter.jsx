import { useState } from "react";
import {
    Rocket,
    CreditCard,
    Settings,
    Headphones,
    MessageCircle,
} from "lucide-react";

import TopHeader from "../components/DashboardHeader";
import Sidebar from "../components/Sidebar";
import HelpCategoryCard from "../components/HelpCategoryCard";
import HelpArticleCard from "../components/HelpArticleCard";
import SecondarySearchBar from "@/components/shared/SecondarySearchBar";
import VendorFaq from "../components/VendorFaq";
import HelpArticleModal from "../components/HelpArticleModal";
import CsCard from "@/components/shared/CsCard";


export default function VendorHelpCenter() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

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
        <div className="min-h-screen flex bg-[var(--color-white)]">
            <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

            <div className="flex-1 flex flex-col">
                <TopHeader onMenuClick={() => setSidebarOpen(true)} />


                <main className="p-4 sm:p-6 space-y-8 bg-[var(--color-white)]">

                    <section className="rounded-xl overflow-hidden text-[var(--color-black)] shadow-sm">
                        <div className="px-4 py-5 text-center">
                            <h1 className="text-3xl sm:text-4xl font-bold mb-4">
                                How can we help you?
                            </h1>

                            <SecondarySearchBar
                                placeholder="Search for guides, FAQs, or issues"
                                onSearch={handleSearch}
                                className="mt-6"
                            />
                        </div>
                    </section>


                    <CsCard
                        paddingHorizontal={1.2}
                        paddingVertical={1.2}
                        borderWidth={1}
                        borderRadius={16}
                    >
                        <section>
                            <h2 className="text-3xl font-bold mb-6">
                                Check out our guide categories
                            </h2>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                <HelpCategoryCard
                                    title="Getting Started"
                                    description="Create account, setup store, publish products."
                                    icon={<Rocket />}
                                />
                                <HelpCategoryCard
                                    title="Orders & Payments"
                                    description="Orders, invoices, refunds & payouts."
                                    icon={<CreditCard />}
                                />
                                <HelpCategoryCard
                                    title="Announcements & Updates"
                                    description="system updates, policy changes. "
                                    icon={<Settings />}
                                />
                                <HelpCategoryCard
                                    title="Support & Issues"
                                    description="Troubleshooting and vendor support."
                                    icon={<Headphones />}
                                />
                            </div>
                        </section>
                    </CsCard>


                    <CsCard>
                        <section className="bg-white rounded-xl p-6">

                            <h2 className="text-3xl font-bold mb-6">Popular Help Articles</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {articles.map((article, index) => (
                                    <HelpArticleCard
                                        key={index}
                                        title={article.title}
                                        onClick={() => {
                                            setSelectedArticle(article);
                                            setOpenModal(true);
                                        }}
                                    />
                                ))}
                            </div>

                        </section>
                    </CsCard>

                    <CsCard>
                        <VendorFaq />
                    </CsCard>


                    <CsCard>
                        <section className="bg-white rounded-xl p-8 border">
                            <div className="text-center">
                                <h3 className="text-3xl font-bold mb-2 text-[var(--color-black)]">
                                    Still need help?
                                </h3>
                                <p className="text-[var(--color-black)]/70 mb-6">
                                    Our support team is available 24/7. Choose the best way to reach us.
                                </p>
                            </div>


                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">

                                <div className="border rounded-xl p-6 hover:bg-slate-50 transition">
                                    <h4 className="font-semibold text-lg text-[var(--color-black)] mb-2">
                                        Live Chat
                                    </h4>
                                    <p className="text-sm text-[var(--color-black)]/70 mb-4">
                                        Chat instantly with our support team for quick help.
                                    </p>
                                    <button className="w-full bg-[var(--color-secondary)] text-white py-3 rounded-lg font-medium">
                                        Start Chat
                                    </button>
                                </div>


                                <div className="border rounded-xl p-6 hover:bg-slate-50 transition">
                                    <h4 className="font-semibold text-lg text-[var(--color-black)] mb-2">
                                        Email Support
                                    </h4>
                                    <p className="text-sm text-[var(--color-black)]/70 mb-4">
                                        Send us your issue and we’ll respond within 24 hours.
                                    </p>
                                    <button className="w-full border border-[var(--color-secondary)] text-[var(--color-secondary)] py-3 rounded-lg font-medium">
                                        Send Email
                                    </button>
                                </div>


                                <div className="border rounded-xl p-6 hover:bg-slate-50 transition">
                                    <h4 className="font-semibold text-lg text-[var(--color-black)] mb-2">
                                        Need Personalized Help?
                                    </h4>
                                    <p className="text-sm text-[var(--color-black)]/70 mb-4">
                                        Tell us what went wrong and we’ll guide you step by step to fix it.
                                    </p>

                                    <button className="w-full bg-[var(--color-primary)] text-[var(--color-white)] py-3 rounded-lg font-medium hover:opacity-90 transition">
                                        Get Help Now
                                    </button>
                                </div>


                            </div>

                            <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-50 rounded-xl p-5">
                                <p className="text-sm text-[var(--color-black)]">
                                    Average response time: <span className="font-semibold text-black">10–30 minutes</span>
                                </p>
                                <p className="text-sm text-[var(--color-black)]/70">
                                    Vendor support priority available for verified vendors
                                </p>
                            </div>
                        </section>
                    </CsCard>



                    <HelpArticleModal
                        open={openModal}
                        onClose={() => setOpenModal(false)}
                        article={selectedArticle}
                    />
                </main>
            </div>
        </div >
    );
}
