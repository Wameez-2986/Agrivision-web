import ContactHero from "@/components/contact/ContactHero";
import ContactInfoBlock from "@/components/contact/ContactInfoBlock";
import ContactCTA from "@/components/contact/ContactCTA";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata = {
  title: {
    absolute: "Contact AgriVision | Support & App Information",
  },
  description:
    "Contact the AgriVision team for technical assistance, APK installation support, feedback on mandi rates, and general agricultural platform inquiries.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact AgriVision | Support & App Information",
    description:
      "Contact the AgriVision team for technical assistance, APK installation support, feedback on mandi rates, and general agricultural platform inquiries.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Contact", url: "/contact" }]} />
      <div className="flex flex-col">
        <ContactHero />
        <ContactInfoBlock />
        <ContactCTA />
      </div>
    </>
  );
}
