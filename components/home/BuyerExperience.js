import Image from "next/image";
import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";

export default function BuyerExperience() {
  return (
    <section id="buyer-experience" className="py-20 md:py-28 bg-cream-100/60 border-b border-border-subtle">
      <PageContainer>
        <SectionHeading
          eyebrow="Buyer Dashboard"
          title="Direct farmgate procurement for institutional & bulk buyers."
          description="Source fresh agricultural produce directly from registered cultivators across India with complete transparency on lot size and farmer contact."
          className="mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Photography Column */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="bg-white border border-border-strong/60 p-3 rounded-sm shadow-xs">
              <div className="relative aspect-[4/3] rounded-xs overflow-hidden">
                <Image
                  src="/images/harvest_produce.jpg"
                  alt="Freshly harvested agricultural produce in rustic baskets"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 text-[11px] font-mono text-charcoal-500 flex justify-between px-1">
                <span>FRESH HARVEST LOTS</span>
                <span className="text-soil-700 font-sans font-medium">Verified Origin</span>
              </div>
            </div>
          </div>

          {/* Editorial Steps Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-6">
            <div className="bg-cream-50 border border-border-subtle p-6 rounded-sm">
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="wheat" size="sm">01</Badge>
                <h4 className="text-xl font-serif text-forest-950 font-bold">
                  Browse Harvest Listings
                </h4>
              </div>
              <p className="text-sm text-charcoal-600 leading-relaxed">
                Filter produce by crop category (grains, pulses, oilseeds, vegetables), geographical location, harvest date, and available quantity.
              </p>
            </div>

            <div className="bg-cream-50 border border-border-subtle p-6 rounded-sm">
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="wheat" size="sm">02</Badge>
                <h4 className="text-xl font-serif text-forest-950 font-bold">
                  Discover Registered Farmers
                </h4>
              </div>
              <p className="text-sm text-charcoal-600 leading-relaxed">
                Access verified cultivator profiles with details on farming location, regional credibility, and history of past produce listings.
              </p>
            </div>

            <div className="bg-cream-50 border border-border-subtle p-6 rounded-sm">
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="wheat" size="sm">03</Badge>
                <h4 className="text-xl font-serif text-forest-950 font-bold">
                  Inspect Detailed Lot Specifications
                </h4>
              </div>
              <p className="text-sm text-charcoal-600 leading-relaxed">
                Review available volume in quintals/kg, harvest readiness timelines, packaging specifications, and expected pricing.
              </p>
            </div>

            <div className="bg-cream-50 border border-border-subtle p-6 rounded-sm">
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="wheat" size="sm">04</Badge>
                <h4 className="text-xl font-serif text-forest-950 font-bold">
                  Direct Mobile Phone Contact
                </h4>
              </div>
              <p className="text-sm text-charcoal-600 leading-relaxed">
                One-tap direct telephone connection to speak with the farmer directly, agree on purchase terms, and arrange field pickup or logistics.
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
