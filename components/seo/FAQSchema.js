import JsonLd from "./JsonLd";
import { FAQ_DATA } from "@/data/faq";

export default function FAQSchema() {
  const allItems = FAQ_DATA.flatMap((category) => category.items);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return <JsonLd schema={faqSchema} />;
}
