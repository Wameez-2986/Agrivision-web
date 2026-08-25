import FeatureHero from "@/components/features/FeatureHero";
import FarmerFeatures from "@/components/features/FarmerFeatures";
import BuyerFeatures from "@/components/features/BuyerFeatures";
import FeaturesCTA from "@/components/features/FeaturesCTA";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata = {
  title: {
    absolute: "AgriVision Features | Marketplace, Weather, Mandi Rates & More",
  },
  description:
    "Explore the complete AgriVision feature suite: 7 farmer tools (Marketplace, Subsidies, Weather, AI Disease Detection, Mandi Rates) and 4 direct buyer workflows.",
  alternates: {
    canonical: "/features",
  },
  openGraph: {
    title: "AgriVision Features | Marketplace, Weather, Mandi Rates & More",
    description:
      "Explore the complete AgriVision feature suite: 7 farmer tools (Marketplace, Subsidies, Weather, AI Disease Detection, Mandi Rates) and 4 direct buyer workflows.",
    url: "/features",
  },
};

export default function FeaturesPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Features", url: "/features" }]} />
      <div className="flex flex-col">
        <FeatureHero />
        <FarmerFeatures />
        <BuyerFeatures />
        <FeaturesCTA />
      </div>
    </>
  );
}
