import ContentWrapper from "@/components/shared/ContentWrapper";
import AboutHero from "../components/AboutHero";
import StoryVision from "../components/StoryVision";
import ImpactStats from "../components/ImpactStats";
import WhyChooseZiraat from "../components/WhyChooseZiraat";
import ProductLifecycle from "../components/ProductLifecycle";
import SupportCTA from "../components/SupportCTA";
import TrustAndCertification from "../components/TrustAndCertification";

export default function AboutUs() {
  return (
    <div>
<<<<<<< HEAD
      <AboutHero />

      <ContentWrapper>
        <div className="min-h-screen bg-[var(--color-light)] px-4 sm:px-8 py-6 space-y-12">
          {/* <StoryVision /> */}
          {/* <ImpactStats /> */}
          <WhyChooseZiraat />
          <TrustAndCertification />
          {/* <ComplianceSection /> */}
          <ProductLifecycle />
          <SupportCTA />
        </div>
      </ContentWrapper>
=======
      {/* <AboutHero /> */}

      <div className="min-h-screen bg-[var(--color-light)] py-6 space-y-12">
        {/* <StoryVision /> */}
        {/* <ImpactStats /> */}
        <ContentWrapper compactScreen>
          <WhyChooseZiraat />
        </ContentWrapper>

        <TrustAndCertification />
        {/* <ComplianceSection /> */}
        <ProductLifecycle />
        <SupportCTA />
      </div>
>>>>>>> c68c9bb5cce0a076a99827aae7373fb9355bfe8b
    </div>
  );
}
