import Image from "next/image";
import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import FeatureSection from "@/components/features/FeatureSection";
import FeatureGrid from "@/components/features/FeatureGrid";
import {
  FARMER_MAJOR_FEATURE,
  FARMER_SUPPORTING_FEATURES,
  FARMER_GRID_FEATURES,
} from "@/data/features";

export default function FarmerFeatures() {
  return (
    <section id="farmer-features" className="py-20 md:py-28 bg-cream-50 border-b border-border-subtle">
      <PageContainer>
        <SectionHeading
          eyebrow="Farmer Dashboard Architecture"
          title="Seven operational modules for crop cultivation & sales."
          description="Designed to give cultivators total independence over pricing, disease mitigation, weather readiness, and direct trade."
          className="mb-14"
        />

        <div className="flex flex-col gap-12">
          {/* Level 1: Major Feature - Marketplace */}
          <FeatureSection
            badge={FARMER_MAJOR_FEATURE.badge}
            moduleNumber={FARMER_MAJOR_FEATURE.moduleNumber}
            title={FARMER_MAJOR_FEATURE.title}
            shortDesc={FARMER_MAJOR_FEATURE.shortDesc}
            fullDesc={FARMER_MAJOR_FEATURE.fullDesc}
            capabilities={FARMER_MAJOR_FEATURE.capabilities}
            image={FARMER_MAJOR_FEATURE.image}
            imageCaption={FARMER_MAJOR_FEATURE.imageCaption}
          />

          {/* Level 2: Supporting Tier - Subsidies & Weather */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {FARMER_SUPPORTING_FEATURES.map((item) => (
              <div
                key={item.id}
                className="bg-cream-100/70 border border-border-subtle p-8 rounded-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant={item.id === "subsidies" ? "soil" : "wheat"}>
                      {item.badge}
                    </Badge>
                    <span className="text-xs font-mono text-soil-700">
                      MODULE {item.moduleNumber}
                    </span>
                  </div>

                  <h3 className="text-2xl font-serif font-bold text-forest-950 mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs font-medium text-soil-700 mb-3">
                    {item.shortDesc}
                  </p>

                  <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed mb-4 font-light">
                    {item.fullDesc}
                  </p>

                  {item.image && (
                    <div className="relative aspect-[16/9] rounded-xs overflow-hidden border border-border-subtle mb-4">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  )}

                  <ul className="space-y-2 pt-3 border-t border-border-subtle/70 text-xs text-charcoal-700">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="text-agri-600 font-bold">•</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-3 border-t border-border-subtle/60 text-[11px] text-soil-700 font-mono">
                  Verified Platform Module
                </div>
              </div>
            ))}
          </div>

          {/* Level 3: Lower Quad - Disease Detection, Mandi Rates, News, My Products */}
          <div>
            <div className="mb-6">
              <h3 className="text-xs uppercase tracking-widest font-semibold text-soil-700">
                Additional Intelligence & Inventory Tools
              </h3>
            </div>
            <FeatureGrid features={FARMER_GRID_FEATURES} />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
