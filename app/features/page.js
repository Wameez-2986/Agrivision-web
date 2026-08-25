import FeatureHero from "@/components/features/FeatureHero";
import FarmerFeatures from "@/components/features/FarmerFeatures";
import BuyerFeatures from "@/components/features/BuyerFeatures";
import FeaturesCTA from "@/components/features/FeaturesCTA";

export const metadata = {
  title: "Features — AgriVision Agricultural Platform",
  description:
    "Explore all 11 modules of AgriVision: Farmer Marketplace, Live Mandi Rates, AI Disease Detection, Subsidies, Weather, and Direct Buyer Procurement.",
};

export default function FeaturesPage() {
  return (
    <div className="flex flex-col">
      <FeatureHero />
      <FarmerFeatures />
      <BuyerFeatures />
      <FeaturesCTA />
    </div>
  );
}
