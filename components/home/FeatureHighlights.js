import Image from "next/image";
import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";

export default function FeatureHighlights() {
  return (
    <section id="features" className="py-20 md:py-28 bg-cream-50 border-b border-border-subtle">
      <PageContainer>
        <SectionHeading
          eyebrow="Core Intelligence Modules"
          title="Practical field tools for everyday agricultural decisions."
          description="In-depth capabilities crafted to address critical moments in the crop cycle: health checks, market pricing, weather preparation, and government support."
          className="mb-16"
        />

        <div className="flex flex-col gap-20">
          {/* Highlight 1: Live Mandi Rates */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 flex flex-col items-start">
              <Badge variant="agri" className="mb-4">Mandi Intelligence</Badge>
              <h3 className="text-3xl sm:text-4xl font-serif text-forest-950 mb-3">
                Know the market before you sell.
              </h3>
              <p className="text-base text-charcoal-700 leading-relaxed mb-6 font-light">
                AgriVision brings real-time mandi rate visibility directly to your mobile screen. Monitor commodity prices across APMC wholesale markets in your state and neighboring districts to understand current demand and negotiate from an informed position.
              </p>
              <div className="space-y-2.5 text-xs text-charcoal-800 w-full pt-4 border-t border-border-subtle">
                <div className="flex items-center gap-2">
                  <span className="text-agri-600 font-bold">•</span>
                  <span>Daily modal, minimum, and maximum APMC price updates</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-agri-600 font-bold">•</span>
                  <span>Filter by state, district, mandi, and crop commodity</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-agri-600 font-bold">•</span>
                  <span>Historical price trend awareness for seasonal planning</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white border border-border-strong/60 p-3 rounded-sm shadow-xs">
                <div className="relative aspect-[4/3] rounded-xs overflow-hidden">
                  <Image
                    src="/images/mandi_market.jpg"
                    alt="Traditional Indian agricultural grain mandi with sacks and weighing scale"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3 text-[11px] font-mono text-charcoal-500 flex justify-between px-1">
                  <span>APMC MARKET COMMERCE</span>
                  <span className="text-soil-700 font-sans font-medium">Real-Time Benchmarks</span>
                </div>
              </div>
            </div>
          </div>

          {/* Highlight 2: Crop Disease Detection */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="bg-white border border-border-strong/60 p-3 rounded-sm shadow-xs">
                <div className="relative aspect-[4/3] rounded-xs overflow-hidden">
                  <Image
                    src="/images/crop_disease.jpg"
                    alt="Close-up photograph of plant leaves under natural sunlight"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3 text-[11px] font-mono text-charcoal-500 flex justify-between px-1">
                  <span>AGRONOMIC HEALTH DIAGNOSIS</span>
                  <span className="text-soil-700 font-sans font-medium">Visual Leaf Scan</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-start">
              <Badge variant="forest" className="mb-4">Crop Diagnostics</Badge>
              <h3 className="text-3xl sm:text-4xl font-serif text-forest-950 mb-3">
                A second look at your crop.
              </h3>
              <p className="text-base text-charcoal-700 leading-relaxed mb-6 font-light">
                Early detection of blight, fungal infections, and nutrient deficiencies can save an entire field. Use the mobile camera to capture clear images of affected leaves and receive diagnostic guidance on symptoms and preventative field steps.
              </p>
              <div className="space-y-2.5 text-xs text-charcoal-800 w-full pt-4 border-t border-border-subtle">
                <div className="flex items-center gap-2">
                  <span className="text-forest-800 font-bold">•</span>
                  <span>Fast photographic image analysis on device</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-forest-800 font-bold">•</span>
                  <span>Identification of common regional crop diseases</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-forest-800 font-bold">•</span>
                  <span>Agronomic recommendations for treatment and soil care</span>
                </div>
              </div>
            </div>
          </div>

          {/* Highlight 3: Weather Forecasts & Subsidies Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Weather Block */}
            <div className="bg-cream-100/70 border border-border-subtle p-8 rounded-sm flex flex-col justify-between">
              <div>
                <Badge variant="wheat" className="mb-4">Meteorology</Badge>
                <h4 className="text-2xl sm:text-3xl font-serif text-forest-950 mb-3">
                  Watch the sky. Plan the field.
                </h4>
                <p className="text-sm text-charcoal-600 leading-relaxed mb-6">
                  Localized temperature forecasts, expected precipitation dates, and humidity levels tailored to agricultural zones help prevent rain damage during harvesting and optimize fertilizer application.
                </p>
                <div className="relative aspect-[16/9] rounded-xs overflow-hidden border border-border-subtle mb-4">
                  <Image
                    src="/images/weather_sky.jpg"
                    alt="Indian agricultural fields under dramatic natural sky"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="pt-4 border-t border-border-subtle/80 text-xs text-soil-700 font-medium">
                Localized Micro-Climate Advisories
              </div>
            </div>

            {/* Subsidies Block */}
            <div className="bg-cream-100/70 border border-border-subtle p-8 rounded-sm flex flex-col justify-between">
              <div>
                <Badge variant="soil" className="mb-4">Government Support</Badge>
                <h4 className="text-2xl sm:text-3xl font-serif text-forest-950 mb-3">
                  Know what support may be available.
                </h4>
                <p className="text-sm text-charcoal-600 leading-relaxed mb-6">
                  Government subsidies for drip irrigation, farm machinery, solar pumps, and certified seeds are frequently underutilized due to lack of information. AgriVision simplifies eligibility details and official application links.
                </p>
                <div className="bg-white border border-border-subtle p-5 rounded-xs space-y-3 text-xs text-charcoal-700">
                  <div className="flex items-center justify-between pb-2 border-b border-border-subtle/60">
                    <span className="font-semibold text-forest-950">Irrigation & Micro-Drip</span>
                    <span className="text-agri-700 font-mono">Central / State</span>
                  </div>
                  <div className="flex items-center justify-between pb-2 border-b border-border-subtle/60">
                    <span className="font-semibold text-forest-950">Solar Pump Installation</span>
                    <span className="text-agri-700 font-mono">PM-KUSUM</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-forest-950">Farm Mechanization & Tools</span>
                    <span className="text-agri-700 font-mono">Sub-Mission</span>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-border-subtle/80 text-xs text-soil-700 font-medium mt-6">
                Verified Governmental Agricultural Schemes
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
