import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import ContentWrapper from "@/components/shared/ContentWrapper";
import { useFaqsQuery } from "@/hooks/useFaqsQuery";
import Spinner from "@/components/ui/Spinner";

function Faq() {
  const [openIndex, setOpenIndex] = useState(null);
  const { data } = useFaqsQuery();
  if (!data) return <Spinner />;

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <ContentWrapper compactScreen>
      <div className=" mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-center text-[var(--color-black)]">
          {data?.heading}
        </h2>

        {data?.faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="border border-[var(--color-gray)] rounded-lg mb-3 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left px-5 py-3 flex justify-between items-center font-medium focus:outline-none text-[var(--color-black)]"
              >
                {faq.question}
                {isOpen ? (
                  <ChevronUp className="w-5 h-5 text-[var(--color-black)]" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[var(--color-black)]" />
                )}
              </button>

              {isOpen && (
                <div className="p-5 bg-[var(--color-white)] text-[var(--color-black)] border-t border-[var(--color-gray)]">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </ContentWrapper>
  );
}

export default Faq;
