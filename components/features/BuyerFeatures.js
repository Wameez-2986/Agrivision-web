import Image from "next/image";
import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import { BUYER_FEATURES } from "@/data/features";

export default function BuyerFeatures() {
  return (
    <section id="buyer-features" className="py-20 md:py-28 bg-cream-100/60 border-b border-border-subtle">
      <PageContainer>
        <SectionHeading
          eyebrow="Buyer Dashboard Architecture"
          title="Direct farmgate procurement for commercial buyers."
          description="Built for wholesalers, processors, and retailers seeking transparent origin, verified cultivator listings, and direct mobile communication."
          className="mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Visual Showcase Column */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="bg-white border border-border-strong/60 p-3 rounded-sm shadow-xs">
              <div className="relative aspect-[4/3] rounded-xs overflow-hidden">
                <Image
                  src="/images/harvest_produce.jpg"
                  alt="Harvest produce in rustic baskets ready for market procurement"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 text-[11px] font-mono text-charcoal-500 flex justify-between px-1">
                <span>COMMERCIAL PROCUREMENT</span>
                <span className="text-soil-700 font-sans font-medium">Direct Sourcing</span>
              </div>
            </div>

            <div className="mt-6 p-5 bg-cream-50 border border-border-subtle rounded-sm">
              <span className="text-[11px] font-mono text-wheat-700 uppercase tracking-wider block mb-1">
                Buyer Guarantee
              </span>
              <p className="text-xs text-charcoal-700 leading-relaxed">
                Connect directly with growers through listed telephone numbers. No platform commissions, no broker markups, and complete visibility over lot readiness.
              </p>
            </div>
          </div>

          {/* 4 Workflows Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-6">
            {BUYER_FEATURES.map((item) => (
              <div
                key={item.id}
                className="bg-cream-50 border border-border-subtle p-6 sm:p-7 rounded-sm"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Badge variant="wheat" size="sm">
                    {item.step}
                  </Badge>
                  <h3 className="text-xl font-serif font-bold text-forest-950">
                    {item.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed mb-4 font-light">
                  {item.desc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-3 border-t border-border-subtle/70 text-[11px] text-charcoal-700">
                  {item.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-wheat-600"></span>
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
