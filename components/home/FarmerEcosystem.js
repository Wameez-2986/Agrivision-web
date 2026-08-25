import Image from "next/image";
import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";

export default function FarmerEcosystem() {
  return (
    <section id="farmer-ecosystem" className="py-20 md:py-28 bg-cream-50 border-b border-border-subtle">
      <PageContainer>
        <SectionHeading
          eyebrow="Farmer Dashboard"
          title="Seven dedicated capabilities built for the grower's season."
          description="Designed to support everyday decisions across cultivation, harvest, and sales without complicated menus or unnecessary friction."
          className="mb-16"
        />

        {/* Varied Scale Editorial Layout */}
        <div className="flex flex-col gap-8">
          {/* Level 1: Large Anchor Feature - Marketplace */}
          <div className="bg-cream-100/70 border border-border-subtle rounded-sm overflow-hidden p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col items-start">
              <div className="flex items-center gap-3 mb-4">
                <Badge variant="agri">Primary Marketplace</Badge>
                <span className="text-xs font-mono text-soil-700">MODULE 01</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-serif text-forest-950 mb-4">
                List Produce & Sell at Fair Farmgate Value
              </h3>
              <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed mb-6">
                The Marketplace enables farmers to create listings for fresh harvest crops. Specify crop variety, quantity available in quintals, harvest readiness date, and expected price per unit.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full pt-4 border-t border-border-subtle text-xs text-charcoal-800">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-agri-600"></span>
                  <span>Instant Listing Creation</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-agri-600"></span>
                  <span>Direct Buyer Visibility</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-agri-600"></span>
                  <span>Zero Middleman Deductions</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-agri-600"></span>
                  <span>Produce Status Tracking</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-xs overflow-hidden border border-border-strong/50 shadow-2xs">
                <Image
                  src="/images/farmer_crop.jpg"
                  alt="Indian farmer inspecting harvested crop in the field"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Level 2: Secondary Tier - Subsidies & Weather Forecasts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Subsidies */}
            <div className="bg-cream-50 border border-border-subtle p-8 rounded-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="soil">Government Schemes</Badge>
                  <span className="text-xs font-mono text-charcoal-400">MODULE 02</span>
                </div>
                <h4 className="text-2xl font-serif text-forest-950 mb-3">
                  Agricultural Subsidies & Schemes
                </h4>
                <p className="text-sm text-charcoal-600 leading-relaxed mb-6">
                  A curated guide to active central and state agricultural subsidy programs, financial assistance criteria, and official application channels for machinery, solar pumps, and seeds.
                </p>
              </div>
              <div className="pt-4 border-t border-border-subtle/80 flex items-center justify-between text-xs text-soil-700 font-medium">
                <span>Verified Agricultural Schemes</span>
                <span>Direct Information →</span>
              </div>
            </div>

            {/* Weather Information */}
            <div className="bg-cream-50 border border-border-subtle p-8 rounded-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="wheat">Meteorological Advisory</Badge>
                  <span className="text-xs font-mono text-charcoal-400">MODULE 03</span>
                </div>
                <h4 className="text-2xl font-serif text-forest-950 mb-3">
                  Localized Weather Awareness
                </h4>
                <p className="text-sm text-charcoal-600 leading-relaxed mb-6">
                  Hyper-local temperature, rainfall probability, humidity, and wind conditions to help plan sowing, spraying, and harvest operations before changing weather arrives.
                </p>
              </div>
              <div className="pt-4 border-t border-border-subtle/80 flex items-center justify-between text-xs text-soil-700 font-medium">
                <span>Field-Specific Forecasts</span>
                <span>Real-Time Weather →</span>
              </div>
            </div>
          </div>

          {/* Level 3: Lower Quad - Disease Detection, Mandi Rates, News, My Products */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Disease Detection */}
            <div className="bg-white border border-border-subtle p-6 rounded-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-agri-700 block mb-2">MODULE 04</span>
                <h5 className="text-lg font-serif text-forest-950 font-bold mb-2">
                  AI Disease Detection
                </h5>
                <p className="text-xs text-charcoal-600 leading-relaxed">
                  Capture plant leaf images with your camera to receive immediate preliminary diagnostic indicators and actionable agronomic remedies.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border-subtle/60 text-[11px] text-soil-700">
                Visual Plant Health
              </div>
            </div>

            {/* Live Mandi Rates */}
            <div className="bg-white border border-border-subtle p-6 rounded-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-agri-700 block mb-2">MODULE 05</span>
                <h5 className="text-lg font-serif text-forest-950 font-bold mb-2">
                  Live Mandi Rates
                </h5>
                <p className="text-xs text-charcoal-600 leading-relaxed">
                  Track prevailing APMC mandi modal, minimum, and maximum rates across regional wholesale mandis to price produce accurately.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border-subtle/60 text-[11px] text-soil-700">
                APMC Price Transparency
              </div>
            </div>

            {/* Agricultural News */}
            <div className="bg-white border border-border-subtle p-6 rounded-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-agri-700 block mb-2">MODULE 06</span>
                <h5 className="text-lg font-serif text-forest-950 font-bold mb-2">
                  Agricultural News
                </h5>
                <p className="text-xs text-charcoal-600 leading-relaxed">
                  Stay updated with official farming circulars, MSP announcements, pest alerts, and seasonal advisories from trusted agricultural departments.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border-subtle/60 text-[11px] text-soil-700">
                Verified Farming Bulletins
              </div>
            </div>

            {/* My Products */}
            <div className="bg-white border border-border-subtle p-6 rounded-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-agri-700 block mb-2">MODULE 07</span>
                <h5 className="text-lg font-serif text-forest-950 font-bold mb-2">
                  My Products Manager
                </h5>
                <p className="text-xs text-charcoal-600 leading-relaxed">
                  Manage active listings, edit stock quantities, update unit pricing, and mark batches as sold directly from your phone.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border-subtle/60 text-[11px] text-soil-700">
                Inventory Management
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
