import AboutHero from "@/components/about/AboutHero";
import WhyAgriVision from "@/components/about/WhyAgriVision";
import FarmerPerspective from "@/components/about/FarmerPerspective";
import BuyerPerspective from "@/components/about/BuyerPerspective";
import PlatformStory from "@/components/about/PlatformStory";
import AboutCTA from "@/components/about/AboutCTA";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata = {
  title: {
    absolute: "About AgriVision | Connecting Farmers and Buyers",
  },
  description:
    "Learn about AgriVision, our agricultural purpose, and how our dual-dashboard Android app brings cultivators and buyers closer with transparent tools.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About AgriVision | Connecting Farmers and Buyers",
    description:
      "Learn about AgriVision, our agricultural purpose, and how our dual-dashboard Android app brings cultivators and buyers closer with transparent tools.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "About", url: "/about" }]} />
      <div className="flex flex-col">
        <AboutHero />
        <WhyAgriVision />
        <FarmerPerspective />
        <BuyerPerspective />
        <PlatformStory />
        <AboutCTA />
      </div>
    </>
  );
}
