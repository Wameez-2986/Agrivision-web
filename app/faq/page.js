import FAQHero from "@/components/faq/FAQHero";
import FAQAccordion from "@/components/faq/FAQAccordion";
import FAQCTA from "@/components/faq/FAQCTA";

export const metadata = {
  title: "FAQ — AgriVision Agricultural Platform",
  description:
    "Frequently asked questions about the AgriVision Android application, mandi rates, disease detection, subsidies, and APK installation.",
};

export default function FAQPage() {
  return (
    <div className="flex flex-col">
      <FAQHero />
      <FAQAccordion />
      <FAQCTA />
    </div>
  );
}
