import PageContainer from "@/components/layout/PageContainer";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function FeatureHero() {
  return (
    <section className="relative overflow-hidden bg-cream-50 pt-12 pb-16 md:pt-20 md:pb-24 border-b border-border-subtle">
      <PageContainer>
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <Badge variant="forest" size="md">
              Application Architecture
            </Badge>
            <span className="text-xs font-semibold uppercase tracking-wider text-soil-700">
              Verified Feature Suite
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal font-serif text-forest-950 tracking-tight leading-[1.12]">
            Built for the field and the market.
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-charcoal-700 leading-relaxed max-w-2xl font-light">
            Explore the complete toolset available inside the AgriVision Android application. Seven dedicated capabilities for growers, and four streamlined procurement workflows for buyers.
          </p>

          {/* Quick Anchor Navigation */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href="#farmer-features" variant="primary" size="md">
              <span className="w-2 h-2 rounded-full bg-agri-400 mr-2"></span>
              Farmer Features (7 Modules)
            </Button>

            <Button href="#buyer-features" variant="outline" size="md">
              <span className="w-2 h-2 rounded-full bg-wheat-600 mr-2"></span>
              Buyer Features (4 Modules)
            </Button>
          </div>

          {/* Quick Specs Footnote */}
          <div className="mt-10 pt-6 border-t border-border-subtle w-full flex flex-wrap items-center justify-center gap-6 text-xs text-charcoal-600 font-medium">
            <span>Dual Dashboard Interfaces</span>
            <span>•</span>
            <span>Real APMC Mandi Rates</span>
            <span>•</span>
            <span>Camera Crop Diagnostics</span>
            <span>•</span>
            <span>Direct Telephone Calling</span>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
