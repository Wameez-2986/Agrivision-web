import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/ui/SectionHeading";

export default function WhyAgriVision() {
  return (
    <section className="py-20 md:py-28 bg-cream-100/60 border-b border-border-subtle">
      <PageContainer>
        <SectionHeading
          eyebrow="Core Philosophy"
          title="Agriculture is far more than cultivation."
          description="Growing a crop is only the first step. To sustain a livelihood, farmers need transparent market intelligence, timely agronomic support, and dependable trade relationships."
          align="center"
          className="mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Farmer Needs Narrative */}
          <div className="lg:col-span-6 bg-cream-50 border border-border-subtle p-8 sm:p-10 rounded-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-6 border-b border-border-subtle">
                <span className="text-xs font-semibold uppercase tracking-widest text-agri-700">
                  The Grower’s Reality
                </span>
                <span className="text-xs font-mono text-soil-700">FIELD PERSPECTIVE</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif text-forest-950 mb-4">
                What Farmers Encounter
              </h3>

              <p className="text-sm text-charcoal-600 leading-relaxed mb-6 font-light">
                Without direct visibility, cultivators are frequently forced to sell at disadvantageous rates without knowing current regional APMC prices, or lose crops to treatable infections due to delayed advice.
              </p>

              <div className="space-y-4 text-xs sm:text-sm text-charcoal-800">
                <div className="p-3.5 bg-cream-100/60 rounded-xs border border-border-subtle/70">
                  <strong className="text-forest-950 font-serif block text-sm mb-1">
                    Market Visibility & Fair Pricing
                  </strong>
                  Farmers need a way to present their harvest directly to commercial purchasers, backed by real-time mandi rate feeds.
                </div>

                <div className="p-3.5 bg-cream-100/60 rounded-xs border border-border-subtle/70">
                  <strong className="text-forest-950 font-serif block text-sm mb-1">
                    Operational & Weather Intelligence
                  </strong>
                  Farmers need micro-climate forecasts to protect harvesting windows and centralized guidance on government subsidy schemes.
                </div>

                <div className="p-3.5 bg-cream-100/60 rounded-xs border border-border-subtle/70">
                  <strong className="text-forest-950 font-serif block text-sm mb-1">
                    Agronomic Disease Support
                  </strong>
                  Farmers need fast, camera-based leaf scans to recognize blight and fungal issues before they spread across acreage.
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-border-subtle text-xs text-agri-700 font-medium">
              AgriVision Farmer Dashboard
            </div>
          </div>

          {/* Buyer Needs Narrative */}
          <div className="lg:col-span-6 bg-cream-50 border border-border-subtle p-8 sm:p-10 rounded-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-6 border-b border-border-subtle">
                <span className="text-xs font-semibold uppercase tracking-widest text-wheat-700">
                  The Purchaser’s Reality
                </span>
                <span className="text-xs font-mono text-soil-700">TRADE PERSPECTIVE</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif text-forest-950 mb-4">
                What Buyers Require
              </h3>

              <p className="text-sm text-charcoal-600 leading-relaxed mb-6 font-light">
                Bulk commodity buyers, food processors, and agricultural traders often deal through multiple intermediary layers, increasing costs and obscuring true harvest origin.
              </p>

              <div className="space-y-4 text-xs sm:text-sm text-charcoal-800">
                <div className="p-3.5 bg-cream-100/60 rounded-xs border border-border-subtle/70">
                  <strong className="text-forest-950 font-serif block text-sm mb-1">
                    Authentic Product Discovery
                  </strong>
                  Buyers need searchable listings by commodity type, available quintals, harvest readiness, and geographical proximity.
                </div>

                <div className="p-3.5 bg-cream-100/60 rounded-xs border border-border-subtle/70">
                  <strong className="text-forest-950 font-serif block text-sm mb-1">
                    Verified Farmer Directory
                  </strong>
                  Buyers need transparent profiles of cultivators to verify credibility and establish long-term sourcing arrangements.
                </div>

                <div className="p-3.5 bg-cream-100/60 rounded-xs border border-border-subtle/70">
                  <strong className="text-forest-950 font-serif block text-sm mb-1">
                    Direct Phone Communication
                  </strong>
                  Buyers need to contact farmers directly over phone to negotiate transparent terms without broker lock-in.
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-border-subtle text-xs text-wheat-700 font-medium">
              AgriVision Buyer Dashboard
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
