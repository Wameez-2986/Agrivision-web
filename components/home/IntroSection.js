import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/ui/SectionHeading";

export default function IntroSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-cream-100/60 border-b border-border-subtle">
      <PageContainer>
        <SectionHeading
          eyebrow="Agricultural Realities"
          title="Bringing essential farming workflows into one unified platform."
          description="Traditional agricultural commerce often separates market information, field advisory, and trade channels. AgriVision unites these needs into a dependable Android tool."
          align="center"
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Farmers Need Box */}
          <div className="bg-cream-50 border border-border-subtle p-8 sm:p-10 rounded-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-border-subtle">
                <span className="text-xs font-semibold uppercase tracking-widest text-agri-700">
                  For Producers
                </span>
                <span className="text-xs font-mono text-charcoal-400">01 / FIELD SIDE</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif text-forest-950 mb-4">
                What Farmers Need
              </h3>

              <p className="text-sm text-charcoal-600 leading-relaxed mb-6">
                To manage a successful harvest season and earn fair compensation, farmers require daily operational clarity:
              </p>

              <ul className="space-y-3.5 text-sm text-charcoal-800">
                <li className="flex items-start gap-3">
                  <span className="text-agri-600 font-bold mt-0.5">•</span>
                  <span><strong>Better Market Visibility:</strong> Showcase current produce lots directly to institutional and bulk buyers.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-agri-600 font-bold mt-0.5">•</span>
                  <span><strong>Live Market Rates:</strong> Transparent APMC mandi price feeds before setting sale prices.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-agri-600 font-bold mt-0.5">•</span>
                  <span><strong>Crop Health Support:</strong> Immediate diagnostic guidance when leaf discoloration or pests appear.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-agri-600 font-bold mt-0.5">•</span>
                  <span><strong>Subsidies & Schemes:</strong> Plain-language summaries of central and state governmental support.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-agri-600 font-bold mt-0.5">•</span>
                  <span><strong>Weather Awareness:</strong> Micro-climate forecasts to plan harvest and irrigation schedules.</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-border-subtle/70 text-xs text-soil-700 font-medium">
              Integrated Farmer Suite
            </div>
          </div>

          {/* Buyers Need Box */}
          <div className="bg-cream-50 border border-border-subtle p-8 sm:p-10 rounded-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-border-subtle">
                <span className="text-xs font-semibold uppercase tracking-widest text-wheat-700">
                  For Buyers
                </span>
                <span className="text-xs font-mono text-charcoal-400">02 / MARKET SIDE</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif text-forest-950 mb-4">
                What Buyers Need
              </h3>

              <p className="text-sm text-charcoal-600 leading-relaxed mb-6">
                Wholesalers, retailers, and food processors require transparent origin and dependable direct relationships:
              </p>

              <ul className="space-y-3.5 text-sm text-charcoal-800">
                <li className="flex items-start gap-3">
                  <span className="text-wheat-600 font-bold mt-0.5">•</span>
                  <span><strong>Direct Access to Products:</strong> Filter active harvest listings by commodity, region, and quantity.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-wheat-600 font-bold mt-0.5">•</span>
                  <span><strong>Access to Registered Farmers:</strong> Discover verified cultivators and agricultural producers directly.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-wheat-600 font-bold mt-0.5">•</span>
                  <span><strong>Direct Communication:</strong> Contact growers directly through listed mobile numbers without intermediary fees.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-wheat-600 font-bold mt-0.5">•</span>
                  <span><strong>Farmgate Transparency:</strong> Accurate harvest dates, packaging information, and origin locations.</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-border-subtle/70 text-xs text-soil-700 font-medium">
              Direct Procurement Marketplace
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
