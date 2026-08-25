import AboutHero from "@/components/about/AboutHero";
import WhyAgriVision from "@/components/about/WhyAgriVision";
import FarmerPerspective from "@/components/about/FarmerPerspective";
import BuyerPerspective from "@/components/about/BuyerPerspective";
import PlatformStory from "@/components/about/PlatformStory";
import AboutCTA from "@/components/about/AboutCTA";

export const metadata = {
  title: "About — AgriVision Agricultural Platform",
  description:
    "Learn about AgriVision: bridging Indian farmers and buyers directly, providing real-time mandi prices, localized weather, and plant health diagnostics.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      <AboutHero />
      <WhyAgriVision />
      <FarmerPerspective />
      <BuyerPerspective />
      <PlatformStory />
      <AboutCTA />
    </div>
  );
}
