import ContentWrapper from "@/components/shared/ContentWrapper";
import AboutHero from "../components/AboutHero";
import StoryVision from "../components/StoryVision";
import ImpactStats from "../components/ImpactStats";
import WhyChooseZiraat from "../components/WhyChooseZiraat";
import ProductLifecycle from "../components/ProductLifecycle";
import SupportCTA from "../components/SupportCTA";
import TrustAndCertification from "../components/TrustAndCertification";
import useIsMobile from "@/hooks/useInMobile";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";

export default function AboutUs() {
  const isMobile = useIsMobile();
  return (
    <div>
      <ContentWrapper>
        {isMobile && (
          <VendorDashboardHeader
            title="About Us"
            description="Learn more about our company and mission"
          />
        )}
      </ContentWrapper>

      {/* <AboutHero /> */}

      {/* <StoryVision /> */}
      {/* <ImpactStats /> */}
      <WhyChooseZiraat />
      <TrustAndCertification />
      <ProductLifecycle />
      {/* <SupportCTA /> */}
    </div>
  );
}
