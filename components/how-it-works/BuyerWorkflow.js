import Image from "next/image";
import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";

export default function BuyerWorkflow() {
  const steps = [
    {
      num: "01",
      title: "Create an account",
      desc: "Install the Android application and register with your email id and password. Select Buyer mode to unlock direct produce discovery and grower profiles.",
    },
    {
      num: "02",
      title: "Browse available products",
      desc: "Filter fresh produce listings across categories (grains, pulses, oilseeds, fresh vegetables) by geographical region, available quintals, and harvest readiness.",
    },
    {
      num: "03",
      title: "Discover farmers",
      desc: "Browse registered farmer profiles to view verified cultivator credentials, farm location details, and past listing consistency.",
    },
    {
      num: "04",
      title: "View farmer-listed products",
      desc: "Inspect comprehensive lot specifics including crop variety, target farmgate rate, lot quantity, and packaging/storage conditions.",
    },
    {
      num: "05",
      title: "Contact farmers directly",
      desc: "Tap the direct phone call button to speak immediately with the grower. Finalize pricing, inspect quality, and schedule transport logistics.",
    },
  ];

  return (
    <section id="buyer-workflow" className="py-20 md:py-28 bg-cream-50 border-b border-border-subtle">
      <PageContainer>
        <SectionHeading
          eyebrow="Buyer Experience Pathway"
          title="Direct harvest procurement for commercial purchasers."
          description="A transparent 5-step sourcing process for wholesalers, retailers, and food processors to connect directly with cultivators."
          className="mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Side Showcase Column */}
          <div className="lg:col-span-5 order-2 lg:order-1 sticky top-28">
            <div className="bg-white border border-border-strong/60 p-3 rounded-sm shadow-xs">
              <div className="relative aspect-4/5 rounded-xs overflow-hidden">
                <Image
                  src="/images/harvest_produce.jpg"
                  alt="Harvest produce in rustic baskets for market procurement"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 text-[11px] font-mono text-charcoal-500 flex justify-between px-1">
                <span>BUYER WORKFLOW</span>
                <span className="text-soil-700 font-sans font-medium">Step 01 - 05</span>
              </div>
            </div>

            <div className="mt-6 p-5 bg-cream-100/60 border border-border-subtle rounded-sm">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="wheat" size="sm">Buyer Advantage</Badge>
              </div>
              <p className="text-xs text-charcoal-700 leading-relaxed">
                Source directly from verified farm gates without paying intermediary fees or hidden brokerage margins.
              </p>
            </div>
          </div>

          {/* Steps Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-6">
            {steps.map((step) => (
              <div
                key={step.num}
                className="bg-cream-100/60 border border-border-subtle p-6 rounded-sm flex items-start gap-5 relative"
              >
                <div className="w-11 h-11 rounded-full bg-wheat-500 text-forest-950 shrink-0 flex items-center justify-center font-mono font-bold text-sm shadow-2xs">
                  {step.num}
                </div>

                <div className="flex flex-col">
                  <h3 className="text-xl font-serif font-bold text-forest-950 mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-light">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
