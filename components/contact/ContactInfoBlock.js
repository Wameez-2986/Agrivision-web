import PageContainer from "@/components/layout/PageContainer";
import Badge from "@/components/ui/Badge";

export default function ContactInfoBlock() {
  return (
    <section className="py-16 md:py-24 bg-cream-100/60 border-b border-border-subtle">
      <PageContainer size="narrow">
        <div className="flex flex-col gap-8">
          {/* Main Inquiries Card */}
          <div className="bg-cream-50 border border-border-subtle p-8 sm:p-10 rounded-sm shadow-xs">
            <div className="flex items-center gap-3 mb-4">
              <Badge variant="soil" size="sm">
                Communication Channels
              </Badge>
              <span className="text-xs font-mono text-soil-700">OFFICIAL SUPPORT</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 mb-3">
              Get in touch with the team.
            </h2>

            <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-light mb-8">
              For developer notes, technical support, bug reports on specific Android builds, or general platform inquiries, please reach out via our designated communication addresses:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Technical Inquiries */}
              <div className="p-5 bg-white border border-border-subtle rounded-xs">
                <span className="text-[11px] font-mono uppercase tracking-wider text-agri-700 block mb-1">
                  Technical & Bug Reports
                </span>
                <h3 className="font-serif font-bold text-base text-forest-950 mb-1">
                  Application Support
                </h3>
                <p className="text-xs text-charcoal-600 leading-relaxed mb-3">
                  Inquiries regarding APK installation, disease scanning functionality, or crash logs.
                </p>
                <div className="text-xs font-mono text-forest-950 font-semibold p-2 bg-cream-100 rounded-xs border border-border-subtle/60 break-all">
                  syedwameez67@gmail.com
                </div>
              </div>

              {/* General Inquiries */}
              <div className="p-5 bg-white border border-border-subtle rounded-xs">
                <span className="text-[11px] font-mono uppercase tracking-wider text-wheat-700 block mb-1">
                  General & Ecosystem
                </span>
                <h3 className="font-serif font-bold text-base text-forest-950 mb-1">
                  General Inquiries
                </h3>
                <p className="text-xs text-charcoal-600 leading-relaxed mb-3">
                  Questions regarding agricultural mandi coverage, cultivator listings, or institutional procurement.
                </p>
                <div className="text-xs font-mono text-forest-950 font-semibold p-2 bg-cream-100 rounded-xs border border-border-subtle/60 break-all">
                  syedwameez67@gmail.com
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-border-subtle/80 text-xs text-charcoal-500 font-light">
              Note: Contact channels are actively reviewed during regular weekday operational hours.
            </div>
          </div>

          {/* Quick FAQ Referral */}
          <div className="bg-white border border-border-subtle p-6 rounded-sm text-center">
            <h3 className="font-serif text-lg font-bold text-forest-950 mb-1">
              Looking for quick answers?
            </h3>
            <p className="text-xs text-charcoal-600 mb-4 font-light">
              Common questions regarding mandi rates, disease scanning, and APK installation are documented in our FAQ.
            </p>
            <a
              href="/faq"
              className="text-xs font-semibold text-agri-700 hover:text-agri-800 underline underline-offset-4"
            >
              Browse Frequently Asked Questions →
            </a>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
