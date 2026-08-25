import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/ui/SectionHeading";

export default function WorkflowStory() {
  const narrativeNodes = [
    {
      stage: "01",
      title: "FIELD",
      subtitle: "Cultivation & Health",
      desc: "Crops are cultivated with weather awareness, soil nutrients, and leaf diagnostic scanning.",
      icon: "🌱",
    },
    {
      stage: "02",
      title: "FARMER",
      subtitle: "Listing & Pricing",
      desc: "The cultivator references live mandi rates and lists available harvest volume at a fair price.",
      icon: "👨‍🌾",
    },
    {
      stage: "03",
      title: "PRODUCT",
      subtitle: "Harvest Specifications",
      desc: "Crop variety, quantity in quintals, readiness date, and packaging details become cataloged.",
      icon: "🌾",
    },
    {
      stage: "04",
      title: "AGRIVISION",
      subtitle: "The Mobile Bridge",
      desc: "Hosts verified listings and provides direct phone contact without intermediary deduction.",
      icon: "📱",
    },
    {
      stage: "05",
      title: "BUYER",
      subtitle: "Direct Procurement",
      desc: "Commercial purchaser reviews produce details, dials the farmer, and closes the transaction.",
      icon: "🤝",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-cream-100/70 border-b border-border-subtle">
      <PageContainer>
        <SectionHeading
          eyebrow="Ecosystem Architecture"
          title="The complete agricultural lifecycle."
          description="How AgriVision seamlessly connects field cultivation, farmer autonomy, produce specifications, and commercial buyer discovery."
          align="center"
          className="mb-16"
        />

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-3">
            {narrativeNodes.map((node, index) => (
              <div
                key={node.title}
                className="bg-cream-50 border border-border-subtle p-5 rounded-sm flex flex-col justify-between relative shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono font-bold text-soil-700">
                      STEP {node.stage}
                    </span>
                    <span className="text-xl">{node.icon}</span>
                  </div>

                  <h3 className="text-lg font-serif font-bold text-forest-950 mb-0.5">
                    {node.title}
                  </h3>

                  <p className="text-[11px] font-medium text-soil-700 mb-2">
                    {node.subtitle}
                  </p>

                  <p className="text-xs text-charcoal-600 leading-relaxed font-light">
                    {node.desc}
                  </p>
                </div>

                <div className="mt-4 pt-2.5 border-t border-border-subtle/70 text-[10px] font-mono text-charcoal-400">
                  {index < narrativeNodes.length - 1 ? "Flows to next stage →" : "Direct Settlement"}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 bg-forest-950 text-cream-50 rounded-sm border border-forest-900 text-center">
            <p className="text-xs sm:text-sm text-cream-200/90 leading-relaxed max-w-2xl mx-auto">
              By grounding technology in the real physical stages of agricultural production, AgriVision creates transparency and fair compensation across the supply chain.
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
