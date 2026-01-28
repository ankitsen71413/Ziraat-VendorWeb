import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import vendorFaqData from "@/data/vendorFaq.json";
import CsCard from "@/components/shared/CsCard";


export default function VendorFaq() {
    const [openIndex, setOpenIndex] = useState(null);
    const { heading, faqs } = vendorFaqData;

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="bg-[var(--color-white)] rounded-xl p-6">
            <h2 className="text-3xl font-bold mb-6 text-center text-[var(--color-black)]">
                {heading}
            </h2>



            <div className="max-w-4xl mx-auto">
                {faqs.map((faq, index) => {
                    const isOpen = openIndex === index;

                    return (
                        <CsCard>
                            <div
                                key={index}
                                className=" rounded-lg mb-3 overflow-hidden transition"
                            >
                                <button
                                    onClick={() => toggleFAQ(index)}
                                    className="w-full text-left px-5 py-5 flex justify-between items-center font-medium text-[var(--color-black)] hover:bg-black-hover"
                                >
                                    {faq.question}
                                    {isOpen ? (
                                        <ChevronUp className="w-8 h-8" />
                                    ) : (
                                        <ChevronDown className="w-5 h-5" />
                                    )}
                                </button>

                                {isOpen && (
                                    <div className="px-5 pb-4 text-md text-[var(--color-black)] ">
                                        {faq.answer}
                                    </div>
                                )}
                            </div>
                        </CsCard>

                    );

                })}
            </div>
        </section >
    );
}
