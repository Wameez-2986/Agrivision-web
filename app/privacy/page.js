import LegalPageLayout from "@/components/legal/LegalPageLayout";
import LegalSection from "@/components/legal/LegalSection";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata = {
  title: {
    absolute: "AgriVision Privacy Policy",
  },
  description:
    "Read the official AgriVision Privacy Policy explaining how account details, produce listings, camera diagnostics, and user data are protected.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "AgriVision Privacy Policy",
    description:
      "Read the official AgriVision Privacy Policy explaining how account details, produce listings, camera diagnostics, and user data are protected.",
    url: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Privacy Policy", url: "/privacy" }]} />
      <LegalPageLayout
        title="Privacy Policy"
        badge="Privacy & Data Practices"
        lastUpdated="2026"
        intro="This Privacy Policy describes how AgriVision ('we', 'us', or 'the platform') handles personal and operational information when you use our official Android mobile application and website."
      >
      <LegalSection number="1" title="Introduction">
        <p>
          AgriVision operates an agricultural marketplace and farmer support platform designed to connect cultivators with buyers and provide essential farming intelligence. We respect user privacy and are committed to handling your data transparently.
        </p>
        <p>
          By downloading, installing, or using the AgriVision application, you acknowledge the information practices outlined in this document.
        </p>
      </LegalSection>

      <LegalSection number="2" title="Information Collected">
        <p>
          We collect only the information necessary to provide marketplace listings, mandi rates, disease diagnostics, and direct communication:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-charcoal-700">
          <li>
            <strong>Account Information:</strong> Mobile phone number, selected role (Farmer or Buyer), and basic profile name provided during registration.
          </li>
          <li>
            <strong>Product & Listing Information:</strong> For farmers listing produce: crop variety name, available volume in quintals, harvest readiness dates, target pricing, and general farm location/district.
          </li>
          <li>
            <strong>Contact Information:</strong> Telephone numbers provided by farmers on active listings to enable direct incoming inquiries from buyers.
          </li>
          <li>
            <strong>Device & Application Information:</strong> Android operating system version, app version, and basic technical crash diagnostics required for app stability.
          </li>
          <li>
            <strong>Camera & Image Data:</strong> Photographs of plant leaves captured temporarily within the application to perform on-device disease diagnostics.
          </li>
        </ul>
      </LegalSection>

      <LegalSection number="3" title="How Information Is Used">
        <p>The information collected is used strictly for operational purposes:</p>
        <ul className="list-disc pl-5 space-y-2 text-charcoal-700">
          <li>To display active agricultural listings to prospective buyers.</li>
          <li>To facilitate direct phone communication between buyers and cultivators.</li>
          <li>To deliver localized weather forecasts and relevant regional mandi price feeds.</li>
          <li>To analyze leaf imagery and return preliminary crop disease indicators.</li>
          <li>To maintain platform reliability and troubleshoot technical issues.</li>
        </ul>
      </LegalSection>

      <LegalSection number="4" title="Data Sharing & Third Parties">
        <p>
          AgriVision is designed as a direct peer-to-peer connection platform. We do not sell your personal data to advertising brokers.
        </p>
        <p>
          When a farmer creates a marketplace listing, the contact telephone number and general region are displayed to registered buyers to enable direct trade. We do not act as an intermediary for transactions, payments, or logistics.
        </p>
      </LegalSection>

      <LegalSection number="5" title="Data Retention">
        <p>
          We retain account details and active produce listings for as long as your account remains active or as needed to provide platform functionality. When a farmer marks a harvest lot as sold or deletes a listing, it is archived from the active marketplace.
        </p>
        <p className="text-xs text-soil-700 font-mono">
          [Data Retention Period: Maintained for active account duration or until deletion request]
        </p>
      </LegalSection>

      <LegalSection number="6" title="Security Practices">
        <p>
          We implement standard technical safeguards to protect information against unauthorized access, alteration, or disclosure. However, no electronic transmission or mobile storage system is 100% immune to potential risks.
        </p>
      </LegalSection>

      <LegalSection number="7" title="User Rights & Choices">
        <p>
          Users have the right to inspect, edit, or remove their produce listings at any time through the 'My Products' module. You may also request account deletion by reaching out to our support channel.
        </p>
      </LegalSection>

      <LegalSection number="8" title="Children's Privacy">
        <p>
          AgriVision is an agricultural business and commercial trade tool intended for individuals of legal age (18 years and above). We do not knowingly collect information from minors.
        </p>
      </LegalSection>

      <LegalSection number="9" title="Changes to this Policy">
        <p>
          We may update this Privacy Policy periodically as new application capabilities are released. Any updates will be reflected on this page with an updated effective date.
        </p>
      </LegalSection>

      <LegalSection number="10" title="Contact Information">
        <p>
          If you have questions, feedback, or privacy-related inquiries regarding the AgriVision application, please contact:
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
