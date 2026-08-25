import HowItWorksHero from "@/components/how-it-works/HowItWorksHero";
import FarmerWorkflow from "@/components/how-it-works/FarmerWorkflow";
import BuyerWorkflow from "@/components/how-it-works/BuyerWorkflow";
import WorkflowStory from "@/components/how-it-works/WorkflowStory";
import HowItWorksCTA from "@/components/how-it-works/HowItWorksCTA";

export const metadata = {
  title: "How It Works — AgriVision Agricultural Platform",
  description:
    "Discover the step-by-step process for farmers listing produce and buyers discovering verified harvests on the AgriVision Android application.",
};

export default function HowItWorksPage() {
  return (
    <div className="flex flex-col">
      <HowItWorksHero />
      <FarmerWorkflow />
      <BuyerWorkflow />
      <WorkflowStory />
      <HowItWorksCTA />
    </div>
  );
}
