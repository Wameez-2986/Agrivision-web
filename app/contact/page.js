import ContactHero from "@/components/contact/ContactHero";
import ContactInfoBlock from "@/components/contact/ContactInfoBlock";
import ContactCTA from "@/components/contact/ContactCTA";

export const metadata = {
  title: "Contact — AgriVision Agricultural Platform",
  description:
    "Official contact and technical support channels for the AgriVision Android application and agricultural platform.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      <ContactHero />
      <ContactInfoBlock />
      <ContactCTA />
    </div>
  );
}
