import { useState } from "react";
import { ChevronDown } from "lucide-react";
import vendorFaqData from "@/data/vendorFaq.json";

export default function VendorFaq() {
  const [openIndex, setOpenIndex] = useState(null);
  const { heading, faqs } = vendorFaqData;

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[var(--color-white)] rounded-xl">

      {/* Heading */}
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-2 text-[var(--color-black)]">
          {heading}
        </h2>

        <p className="text-sm text-gray-500">
          Quick answers to common vendor questions
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className="
                border border-gray-200
                rounded-xl
                bg-white
                transition
                hover:shadow-sm
              "
            >
              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="
                  w-full px-6 py-5
                  flex items-start gap-4
                  text-left
                  font-medium text-[var(--color-black)]
                  hover:bg-gray-50
                  transition
                "
              >
                <span className="flex-1 leading-snug">
                  {faq.question}
                </span>

                <ChevronDown
                  className={`mt-1 shrink-0 w-5 h-5 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Answer */}
              <div
                className={`
                  px-6 overflow-hidden transition-all duration-300
                  ${isOpen ? "max-h-40 pb-4 opacity-100" : "max-h-0 opacity-0"}
                `}
              >
                <p className="text-sm text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}
