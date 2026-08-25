import Image from "next/image";
import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";

export default function BuyerPerspective() {
  const buyerFeatures = [
    {
      title: "Discover Fresh Produce",
      desc: "Search through cataloged harvest listings by crop type, regional market, harvest date, and available volume.",
    },
    {
      title: "Discover Verified Cultivators",
      desc: "Review grower credentials, agricultural region details, and historical listing activity directly.",
    },
    {
      title: "Inspect Farmer-Listed Details",
      desc: "Access comprehensive harvest lot specifics including variety, target farmgate rate, and storage/packaging notes.",
    },
    {
      title: "Direct Mobile Communication",
      desc: "Call the grower directly with a single tap to discuss delivery logistics, quality inspection, and settlement terms.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-cream-100/60 border-b border-border-subtle">
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Photography Column */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="bg-white border border-border-strong/60 p-3 rounded-sm shadow-xs">
              <div className="relative aspect-[4/5] rounded-xs overflow-hidden">
                <Image
                  src="/images/mandi_market.jpg"
                  alt="Traditional agricultural trade market in India"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 text-[11px] font-mono text-charcoal-500 flex justify-between px-1">
                <span>BUYER PROCUREMENT</span>
                <span className="text-soil-700 font-sans font-medium">Direct Sourcing</span>
              </div>
            </div>
          </div>

          {/* Text and Features Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-start">
            <Badge variant="wheat" className="mb-4">Buyer Perspective</Badge>
            <SectionHeading
              title="Transparent farmgate procurement without intermediaries."
              description="For wholesalers, retailers, and bulk agricultural purchasers, AgriVision provides immediate access to harvest inventory and authentic direct relationships with producers."
              className="mb-8"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {buyerFeatures.map((item, idx) => (
                <div
                  key={item.title}
                  className="p-5 bg-cream-50 border border-border-subtle rounded-sm"
                >
                  <span className="text-[10px] font-mono text-wheat-700 block mb-1">
                    BUYER 0{idx + 1}
                  </span>
                  <h4 className="text-base font-serif font-bold text-forest-950 mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-charcoal-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-white border border-border-subtle rounded-sm w-full">
              <p className="text-xs text-charcoal-700 leading-relaxed font-medium">
                No hidden commissions • No middleman fee markups • Direct transparent dialogue between buyer and grower
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
