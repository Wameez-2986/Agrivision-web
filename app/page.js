import HeroSection from "@/components/home/HeroSection";
import IntroSection from "@/components/home/IntroSection";
import FarmerEcosystem from "@/components/home/FarmerEcosystem";
import AppShowcase from "@/components/home/AppShowcase";
import DirectConnection from "@/components/home/DirectConnection";
import BuyerExperience from "@/components/home/BuyerExperience";
import FeatureHighlights from "@/components/home/FeatureHighlights";
import DownloadCTA from "@/components/home/DownloadCTA";

export default function HomePage() {
  return (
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
  );
}
