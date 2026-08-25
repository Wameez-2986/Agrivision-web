import PageContainer from "@/components/layout/PageContainer";
import Badge from "@/components/ui/Badge";

export default function LegalPageLayout({
  title,
  badge = "Policy Document",
  lastUpdated = "2026",
  intro,
  children,
}) {
  return (
    <article className="py-12 md:py-20 bg-cream-50">
      <PageContainer size="narrow">
        {/* Header Block */}
        <header className="pb-10 mb-12 border-b border-border-subtle text-left">
          <div className="flex items-center gap-3 mb-4">
            <Badge variant="forest" size="sm">
              {badge}
            </Badge>
            <span className="text-xs font-mono text-soil-700">
              Effective: {lastUpdated}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-forest-950 tracking-tight leading-[1.15] mb-6">
            {title}
          </h1>

          {intro && (
            <p className="text-base sm:text-lg text-charcoal-700 leading-relaxed font-light">
              {intro}
            </p>
          )}
        </header>

        {/* Legal Body Sections */}
        <div className="space-y-12 text-sm sm:text-base text-charcoal-800 leading-relaxed font-light">
          {children}
        </div>

        {/* Footer Note */}
        <footer className="mt-16 pt-8 border-t border-border-subtle text-xs text-charcoal-500 font-light flex flex-col sm:flex-row justify-between gap-4">
          <p>© 2026 AgriVision. All rights reserved.</p>
          <p>Official Android Mobile Platform</p>
        </footer>
      </PageContainer>
    </article>
  );
}
