import FAQHero from "@/components/faq/FAQHero";
import FAQAccordion from "@/components/faq/FAQAccordion";
import FAQCTA from "@/components/faq/FAQCTA";
import FAQSchema from "@/components/seo/FAQSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata = {
  title: {
    absolute: "AgriVision FAQ | Agriculture App & Marketplace Questions",
  },
  description:
    "Find clear answers to common questions about the AgriVision Android application, mandi rates, disease detection, government subsidies, and APK installation.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "AgriVision FAQ | Agriculture App & Marketplace Questions",
    description:
      "Find clear answers to common questions about the AgriVision Android application, mandi rates, disease detection, government subsidies, and APK installation.",
    url: "/faq",
  },
};

export default function FAQPage() {
  return (
    <>
      <FAQSchema />
      <BreadcrumbSchema items={[{ name: "FAQ", url: "/faq" }]} />
      <div className="flex flex-col">
        <FAQHero />
        <FAQAccordion />
        <FAQCTA />
      </div>
    </>
  );
}
