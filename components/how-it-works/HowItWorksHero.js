import PageContainer from "@/components/layout/PageContainer";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function HowItWorksHero() {
  return (
    <section className="relative overflow-hidden bg-cream-50 pt-12 pb-16 md:pt-20 md:pb-24 border-b border-border-subtle">
      <PageContainer>
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <Badge variant="forest" size="md">
              User Experience Guide
            </Badge>
            <span className="text-xs font-semibold uppercase tracking-wider text-soil-700">
              Simple 5-Step Pathways
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal font-serif text-forest-950 tracking-tight leading-[1.12]">
            A direct path from cultivation to commerce.
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-charcoal-700 leading-relaxed max-w-2xl font-light">
            AgriVision removes technical complexity and intermediary barriers. Follow the straightforward process for both growers and commercial buyers.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href="#farmer-workflow" variant="primary" size="md">
              <span className="w-2 h-2 rounded-full bg-agri-400 mr-2"></span>
              Farmer Process (5 Steps)
            </Button>

            <Button href="#buyer-workflow" variant="outline" size="md">
              <span className="w-2 h-2 rounded-full bg-wheat-600 mr-2"></span>
              Buyer Process (5 Steps)
            </Button>
          </div>

          <div className="mt-10 pt-6 border-t border-border-subtle w-full flex flex-wrap items-center justify-center gap-6 text-xs text-charcoal-600 font-medium">
            <span>Direct Mobile Verification</span>
            <span>•</span>
            <span>Zero Listing Charges</span>
            <span>•</span>
            <span>Direct Phone Connections</span>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
