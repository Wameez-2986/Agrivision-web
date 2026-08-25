import PageContainer from "@/components/layout/PageContainer";
import Badge from "@/components/ui/Badge";

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-cream-50 pt-12 pb-16 md:pt-20 md:pb-24 border-b border-border-subtle">
      <PageContainer>
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <Badge variant="forest" size="md">
              Official Communication
            </Badge>
            <span className="text-xs font-semibold uppercase tracking-wider text-soil-700">
              Support & Inquiries
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal font-serif text-forest-950 tracking-tight leading-[1.12]">
            Contact AgriVision
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-charcoal-700 leading-relaxed font-light">
            Have a question about the application, feedback on mandi rates, or technical inquiries regarding the Android APK?
          </p>
        </div>
      </PageContainer>
    </section>
  );
}
