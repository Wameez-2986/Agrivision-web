import PageContainer from "@/components/layout/PageContainer";
import Badge from "@/components/ui/Badge";

export default function FAQHero() {
  return (
    <section className="relative overflow-hidden bg-cream-50 pt-12 pb-16 md:pt-20 md:pb-24 border-b border-border-subtle">
      <PageContainer>
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <Badge variant="forest" size="md">
              Knowledge & Support
            </Badge>
            <span className="text-xs font-semibold uppercase tracking-wider text-soil-700">
              Verified Guidelines
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal font-serif text-forest-950 tracking-tight leading-[1.12]">
            Frequently Asked Questions
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-charcoal-700 leading-relaxed font-light">
            Clear answers about the AgriVision Android application, dual dashboards, live mandi pricing, disease diagnostics, and installation.
          </p>
        </div>
      </PageContainer>
    </section>
  );
}
