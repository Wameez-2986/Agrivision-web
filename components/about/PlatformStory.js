import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/ui/SectionHeading";

export default function PlatformStory() {
  const steps = [
    {
      num: "01",
      label: "THE FIELD",
      title: "Crop Cultivation & Harvest",
      desc: "Agricultural production takes place on farm acreage with weather considerations, soil management, and crop health scans.",
      icon: "🌾",
      color: "bg-forest-900 text-wheat-200",
    },
    {
      num: "02",
      label: "THE FARMER",
      title: "Listing & Price Setting",
      desc: "The cultivator evaluates regional APMC mandi rates and creates a transparent listing specifying crop type, quantity, and price.",
      icon: "👨‍🌾",
      color: "bg-agri-700 text-cream-50",
    },
    {
      num: "03",
      label: "AGRIVISION",
      title: "The Mobile Platform Bridge",
      desc: "Hosts verified grower listings, publishes live mandi intelligence, and connects counterparties without locking communication behind paywalls.",
      icon: "🌱",
      color: "bg-wheat-500 text-forest-950 font-bold",
    },
    {
      num: "04",
      label: "THE BUYER",
      title: "Direct Sourcing & Procurement",
      desc: "The buyer discovers available harvest lots, verifies details, and initiates direct phone communication with the farmer to arrange purchase.",
      icon: "📦",
      color: "bg-soil-700 text-cream-50",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-cream-50 border-b border-border-subtle">
      <PageContainer>
        <SectionHeading
          eyebrow="Agricultural Narrative"
          title="The journey from soil to settlement."
          description="How AgriVision simplifies the relationship between the farm gate and commercial market demand through direct digital infrastructure."
          align="center"
          className="mb-16"
        />

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {steps.map((step) => (
              <div
                key={step.label}
                className="bg-cream-100/60 border border-border-subtle p-6 sm:p-8 rounded-sm flex flex-col justify-between relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-soil-700">
                      STAGE {step.num}
                    </span>
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-base shadow-xs ${step.color}`}
                    >
                      {step.icon}
                    </div>
                  </div>

                  <span className="text-[11px] font-mono tracking-wider uppercase text-charcoal-500 block mb-1">
                    {step.label}
                  </span>

                  <h3 className="text-xl font-serif text-forest-950 font-bold mb-3">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-light">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border-subtle/80 text-[11px] text-soil-700 font-medium">
                  Verified Agricultural Flow
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 bg-forest-950 text-cream-50 rounded-sm border border-forest-900 text-center">
            <p className="text-xs sm:text-sm text-cream-200/90 leading-relaxed max-w-2xl mx-auto">
              <strong>AgriVision Principle:</strong> Direct communication between the grower and purchaser ensures fair market valuation and strengthens local agricultural economies.
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
