import HeroSection from "@/components/home/HeroSection";
import IntroSection from "@/components/home/IntroSection";
import FarmerEcosystem from "@/components/home/FarmerEcosystem";
import AppShowcase from "@/components/home/AppShowcase";
import DirectConnection from "@/components/home/DirectConnection";
import BuyerExperience from "@/components/home/BuyerExperience";
import FeatureHighlights from "@/components/home/FeatureHighlights";
import DownloadCTA from "@/components/home/DownloadCTA";
import RootSchema from "@/components/seo/RootSchema";
import SoftwareAppSchema from "@/components/seo/SoftwareAppSchema";

export const metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <RootSchema />
      <SoftwareAppSchema />
      <div className="flex flex-col">
        <HeroSection />
        <IntroSection />
        <FarmerEcosystem />
        <AppShowcase />
        <DirectConnection />
        <BuyerExperience />
        <FeatureHighlights />
        <DownloadCTA />
      </div>
    </>
  );
}
