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
    </div>
  );
}
