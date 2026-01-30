import ContentWrapper from "@/components/shared/ContentWrapper";
import AboutHero from "../components/AboutHero";
import StoryVision from "../components/StoryVision";
import ImpactStats from "../components/ImpactStats";
import WhyChooseZiraat from "../components/WhyChooseZiraat";
import ComplianceSection from "../components/ComplianceSection";
import ProductLifecycle from "../components/ProductLifecycle";
import SupportCTA from "../components/SupportCTA";
import TrustAndCertification from "../components/TrustAndCertification";


export default function AboutUs() {
  return (
   <div>
     <AboutHero />
  

    <ContentWrapper>
      <div className="min-h-screen bg-[var(--color-light)] px-4 sm:px-8 py-6 space-y-12">
    
       
        {/* <StoryVision /> */}
        {/* <ImpactStats /> */}
        <WhyChooseZiraat />
         <TrustAndCertification/>
        {/* <ComplianceSection /> */}
        <ProductLifecycle />
        <SupportCTA />
      </div>
    </ContentWrapper>
     </div>
  );
}
