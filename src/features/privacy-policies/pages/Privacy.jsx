import ContentWrapper from "@/components/shared/ContentWrapper";
import Spinner from "@/components/ui/Spinner";
import { usePrivacyDataQuery } from "@/hooks/privacyQuery";
import React from "react";

function PrivacyPolicy() {
  const { data } = usePrivacyDataQuery();
  if (!data) return <Spinner />;

  return (
    <ContentWrapper compactScreen>
      <div className="py-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="text-black lg:col-span-8">
            {/* TOP SECTION */}
            <h6 className="pb-2 text-xs uppercase">{data?.subtitle}</h6>

            <h1 className="text-xl sm:text-2xl md:text-3xl">{data?.title}</h1>

            <p className="pt-6 text-base sm:text-base md:text-base leading-relaxed">
              {data?.description}
            </p>

            {/* SECTIONS */}
            {data?.sections?.map((section, index) => (
              <div key={index}>
                <h3 className="pb-4 pt-8 text-lg underline">
                  {section.heading}
                </h3>

                {/* Paragraph */}
                {section.text && (
                  <p className="text-base leading-relaxed">{section.text}</p>
                )}

                {/* List */}
                {section.list && (
                  <ul className="ms-6 list-disc space-y-2 text-base">
                    {section.list.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {/* FOOTER */}
            <p className="pt-6 text-sm leading-relaxed">
              Last Updated: <b>{data?.footer?.lastUpdated}</b>
              <br />
              {data?.footer?.note}
            </p>
          </div>
        </div>
      </div>
    </ContentWrapper>
  );
}

export default PrivacyPolicy;
