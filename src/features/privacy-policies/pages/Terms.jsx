import ContentWrapper from "@/components/shared/ContentWrapper";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";
import Spinner from "@/components/ui/Spinner";
import { useTermsDataQuery } from "@/hooks/termsQuery";
import useIsMobile from "@/hooks/useInMobile";

function Terms() {
  const isMobile = useIsMobile();
  const { data } = useTermsDataQuery();

  if (!data) return <Spinner />;

  return (
    <ContentWrapper compactScreen>
      {isMobile && (
        <VendorDashboardHeader
          title="Terms"
          description="Rules and conditions for using our services"
        />
      )}

      <div className="py-8">
        <div className="text-black">
          <h6 className="pb-2 text-xs uppercase tracking-wide">
            {data?.subtitle}
          </h6>

          <h1 className="text-xl sm:text-2xl md:text-3xl">{data?.title}</h1>

          {/* INTRO */}
          <p className="pt-5 text-base leading-relaxed">{data?.intro}</p>

          {/* DESCRIPTION */}
          <p className="pt-5 text-base leading-relaxed">{data?.description}</p>

          {/* CONDITIONS LIST */}
          <p className="pt-5 text-base leading-relaxed">
            When using our Services, you agree to:
            <br />
            <br />
            {data?.conditions?.map((item, i) => (
              <div key={i}>• {item}</div>
            ))}
            <br />
            <b>{data?.conditionsNotice}</b>
          </p>

          {/* OWNERSHIP NOTICE */}
          <p className="pt-6 text-base leading-relaxed">
            <b>{data?.ownershipNotice}</b>
          </p>

          {/* SECTIONS */}
          {data?.sections?.map((section, index) => (
            <div key={index}>
              <h2 className="pt-8 text-lg">{section.heading}</h2>
              <p className="pt-4 text-base leading-relaxed">{section.text}</p>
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
    </ContentWrapper>
  );
}

export default Terms;
