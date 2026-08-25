import JsonLd from "./JsonLd";

export default function SoftwareAppSchema() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://agrivision.in";

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AgriVision",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Agriculture & Marketplace",
    operatingSystem: "Android 8.0 and above",
    softwareVersion: "Latest Release",
    description:
      "AgriVision is an Android application for farmers and commercial buyers featuring a direct farmgate produce marketplace, daily APMC mandi rates, AI crop disease detection, localized weather forecasts, and agricultural subsidies.",
    url: `${siteUrl}/download`,
    downloadUrl: `${siteUrl}/downloads/agrivision.apk`,
    screenshot: [
      `${siteUrl}/images/farmer_crop.jpg`,
      `${siteUrl}/images/harvest_produce.jpg`,
    ],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
    publisher: {
      "@type": "Organization",
      name: "AgriVision",
      url: siteUrl,
    },
  };

  return <JsonLd schema={appSchema} />;
}
