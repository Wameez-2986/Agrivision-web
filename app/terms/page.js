import LegalPageLayout from "@/components/legal/LegalPageLayout";
import LegalSection from "@/components/legal/LegalSection";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata = {
  title: {
    absolute: "AgriVision Terms & Conditions",
  },
  description:
    "Review the Terms and Conditions governing the use of the AgriVision Android mobile application, marketplace listings, and direct trade interactions.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "AgriVision Terms & Conditions",
    description:
      "Review the Terms and Conditions governing the use of the AgriVision Android mobile application, marketplace listings, and direct trade interactions.",
    url: "/terms",
  },
};

export default function TermsPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Terms & Conditions", url: "/terms" }]} />
      <LegalPageLayout
        title="Terms & Conditions"
        badge="User Agreement"
        lastUpdated="2026"
        intro="These Terms & Conditions govern your access to and use of the AgriVision official Android application and website. Please read them carefully before creating an account or listing produce."
      >
      <LegalSection number="1" title="Acceptance of Terms">
        <p>
          By creating an account, accessing the marketplace, or utilizing any feature within the AgriVision platform, you agree to comply with and be bound by these Terms & Conditions. If you do not agree, you must refrain from using the application.
        </p>
      </LegalSection>

      <LegalSection number="2" title="Eligibility">
        <p>
          To register and use AgriVision, you must be at least 18 years of age and legally capable of entering into binding commercial agreements within your jurisdiction.
        </p>
      </LegalSection>

      <LegalSection number="3" title="Account Responsibilities">
        <p>
          Users are responsible for maintaining the accuracy of their registered phone numbers and profiles. You are solely responsible for all activities that occur under your account.
        </p>
      </LegalSection>

      <LegalSection number="4" title="Marketplace Usage & Product Listings">
        <p>
          AgriVision provides a listing and discovery venue connecting agricultural producers and buyers. The platform facilitates discovery but does not take custody of agricultural commodities, process in-app payments, or provide transport logistics.
        </p>
      </LegalSection>

      <LegalSection number="5" title="Farmer Responsibilities">
        <p>Farmers who publish produce listings agree that:</p>
        <ul className="list-disc pl-5 space-y-2 text-charcoal-700">
          <li>All listed crop varieties, quantities, harvest readiness dates, and pricing representations are truthful and accurate to the best of their knowledge.</li>
          <li>They have legitimate title and custody of the commodities offered for sale.</li>
          <li>They will promptly update or archive listings when crops are sold or no longer available.</li>
        </ul>
      </LegalSection>

      <LegalSection number="6" title="Buyer Responsibilities">
        <p>Commercial and institutional buyers agree that:</p>
        <ul className="list-disc pl-5 space-y-2 text-charcoal-700">
          <li>Inquiries made to farmers are genuine business inquiries regarding agricultural procurement.</li>
          <li>They will conduct due diligence regarding produce quality, weighing standards, and delivery terms before concluding purchases.</li>
          <li>They will respect cultivator communication preferences and avoid unsolicited marketing.</li>
        </ul>
      </LegalSection>

      <LegalSection number="7" title="Direct Communication & Transactions">
        <p>
          All price negotiations, delivery arrangements, quality inspections, and monetary settlements occur directly between the farmer and the buyer. AgriVision is not a party to any commercial contracts between counterparties and charges zero transactional commission.
        </p>
      </LegalSection>

      <LegalSection number="8" title="Prohibited Activities">
        <p>Users agree not to:</p>
        <ul className="list-disc pl-5 space-y-2 text-charcoal-700">
          <li>Post fraudulent, fictitious, or misleading produce listings.</li>
          <li>Misrepresent identity, contact details, or farming credentials.</li>
          <li>Interfere with the integrity, performance, or security of the Android application.</li>
          <li>Scrape or extract user directories or mandi data for unauthorized bulk commercial exploitation.</li>
        </ul>
      </LegalSection>

      <LegalSection number="9" title="Intellectual Property">
        <p>
          The AgriVision name, emblem, logo, application interface designs, and software code are the intellectual property of AgriVision. Users are granted a revocable, non-exclusive license to use the Android APK for its intended personal and business purposes.
        </p>
      </LegalSection>

      <LegalSection number="10" title="Disclaimer of Warranties">
        <p>
          The platform, including mandi price feeds, weather advisories, subsidy summaries, and AI disease diagnostics, is provided on an &apos;as-is&apos; and &apos;as-available&apos; basis. While we strive for accuracy, market prices fluctuate rapidly and disease scans are preliminary visual indicators that should be supplemented with professional field agronomy.
        </p>
      </LegalSection>

      <LegalSection number="11" title="Limitation of Liability">
        <p>
          To the fullest extent permitted by law, AgriVision shall not be liable for any indirect, incidental, or consequential damages arising from commercial crop transactions, transportation delays, harvest quality disputes, or third-party interactions.
        </p>
      </LegalSection>

      <LegalSection number="12" title="Modifications to Terms">
        <p>
          We reserve the right to modify these terms at any time. Material changes will be indicated with a revised effective date on this page.
        </p>
      </LegalSection>

      <LegalSection number="13" title="Contact Information">
        <p>
          For legal inquiries, feedback, or notices regarding these terms, please contact:
        </p>
        <div className="p-4 bg-cream-100/70 border border-border-subtle rounded-xs text-xs font-mono">
          Email: syedwameez67@gmail.com / syedwameez67@gmail.com
          <br />
          Platform: AgriVision Official Android Distribution
        </div>
      </LegalSection>
    </LegalPageLayout>
    </>
  );
}
