import JsonLd from "./JsonLd";

export default function BreadcrumbSchema({ items = [] }) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://agrivision.in";

  const breadcrumbList = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteUrl,
    },
    ...items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 2,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${siteUrl}${item.url}`,
    })),
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbList,
  };

  return <JsonLd schema={schema} />;
}
