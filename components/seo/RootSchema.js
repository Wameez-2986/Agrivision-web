import JsonLd from "./JsonLd";

export default function RootSchema() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://agrivision.in";

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AgriVision",
    url: siteUrl,
    logo: `${siteUrl}/brand/agrivision-logo.png`,
    description:
      "AgriVision is an agricultural marketplace and farmer support platform connecting Indian farmers directly with buyers and providing real-time mandi rates, disease diagnostics, weather advisories, and subsidies.",
    sameAs: [],
  };

  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AgriVision",
    url: siteUrl,
    description:
      "Official website for AgriVision: agricultural marketplace and farmer support Android application.",
    publisher: {
      "@type": "Organization",
      name: "AgriVision",
      url: siteUrl,
      logo: `${siteUrl}/brand/agrivision-logo.png`,
    },
  };

  return (
    <>
      <JsonLd schema={organizationSchema} />
      <JsonLd schema={webSiteSchema} />
    </>
  );
}
