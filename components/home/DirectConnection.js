import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/ui/SectionHeading";

export default function DirectConnection() {
  return (
    <section className="py-20 md:py-28 bg-cream-50 border-b border-border-subtle">
      <PageContainer>
        <SectionHeading
          eyebrow="Direct Trade Model"
          title="Bringing farmers and buyers closer."
          description="By replacing multiple layers of informal intermediaries with direct mobile communication, AgriVision enables transparent agricultural trade."
          align="center"
          className="mb-16"
        />

        {/* Agricultural Flow Visual */}
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* Step 1: Farmer */}
            <div className="bg-cream-100/60 border border-border-subtle p-8 rounded-sm text-center flex flex-col items-center justify-between relative">
              <div className="w-12 h-12 rounded-full bg-forest-900 text-wheat-200 flex items-center justify-center font-serif text-lg font-bold mb-4 shadow-2xs">
                🌾
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-soil-700 mb-1">
                Step 01 / Origin
              </div>
              <h4 className="text-2xl font-serif text-forest-950 font-bold mb-3">
                The Farmer
              </h4>
              <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                Harvests crop, checks current mandi benchmark prices, and creates a clear listing with quantity, location, and contact number.
              </p>
              <div className="mt-6 pt-4 border-t border-border-subtle w-full text-[11px] font-medium text-agri-700">
                Direct Farmgate Ownership
              </div>
            </div>

            {/* Step 2: AgriVision Platform */}
            <div className="bg-forest-950 text-cream-50 border border-forest-900 p-8 rounded-sm text-center flex flex-col items-center justify-between relative shadow-sm">
              <div className="w-12 h-12 rounded-full bg-wheat-500 text-forest-950 flex items-center justify-center font-serif text-lg font-bold mb-4 shadow-xs">
                🌱
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-wheat-300 mb-1">
                Step 02 / Bridge
              </div>
              <h4 className="text-2xl font-serif text-cream-50 font-bold mb-3">
                AgriVision
              </h4>
              <p className="text-xs sm:text-sm text-cream-200/80 leading-relaxed">
                Hosts verified listings, provides real-time mandi intelligence, and connects counterparties without locking communication behind commissions.
              </p>
              <div className="mt-6 pt-4 border-t border-forest-800 w-full text-[11px] font-medium text-wheat-300">
                Transparent Platform Utility
              </div>
            </div>

            {/* Step 3: Buyer */}
            <div className="bg-cream-100/60 border border-border-subtle p-8 rounded-sm text-center flex flex-col items-center justify-between relative">
              <div className="w-12 h-12 rounded-full bg-soil-700 text-cream-100 flex items-center justify-center font-serif text-lg font-bold mb-4 shadow-2xs">
                📦
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-soil-700 mb-1">
                Step 03 / Procurement
              </div>
              <h4 className="text-2xl font-serif text-forest-950 font-bold mb-3">
                The Buyer
              </h4>
              <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                Discovers produce, verifies grower credentials, and dials the farmer directly to finalize logistics and payment terms.
              </p>
              <div className="mt-6 pt-4 border-t border-border-subtle w-full text-[11px] font-medium text-wheat-700">
                Direct Phone Negotiation
              </div>
            </div>
          </div>

          {/* Grounded Summary Callout */}
          <div className="mt-10 p-6 bg-white border border-border-subtle rounded-sm text-center">
            <p className="text-xs sm:text-sm text-charcoal-700 font-medium">
              Zero commissions deducted • No artificial middleman markups • Real direct phone communication
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
