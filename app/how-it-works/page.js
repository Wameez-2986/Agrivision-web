import HowItWorksHero from "@/components/how-it-works/HowItWorksHero";
import FarmerWorkflow from "@/components/how-it-works/FarmerWorkflow";
import BuyerWorkflow from "@/components/how-it-works/BuyerWorkflow";
import WorkflowStory from "@/components/how-it-works/WorkflowStory";
import HowItWorksCTA from "@/components/how-it-works/HowItWorksCTA";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata = {
  title: {
    absolute: "How AgriVision Works | Farmers & Buyers",
  },
  description:
    "Discover how AgriVision works for Indian farmers and commercial buyers. Step-by-step guidance from harvest listing to direct mobile communication.",
  alternates: {
    canonical: "/how-it-works",
  },
  openGraph: {
    title: "How AgriVision Works | Farmers & Buyers",
    description:
      "Discover how AgriVision works for Indian farmers and commercial buyers. Step-by-step guidance from harvest listing to direct mobile communication.",
    url: "/how-it-works",
  },
};

export default function HowItWorksPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "How It Works", url: "/how-it-works" }]} />
      <div className="flex flex-col">
        <HowItWorksHero />
        <FarmerWorkflow />
        <BuyerWorkflow />
        <WorkflowStory />
        <HowItWorksCTA />
      </div>
    </>
  );
}
