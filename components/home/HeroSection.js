import Image from "next/image";
import PageContainer from "@/components/layout/PageContainer";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { APK_CONFIG } from "@/data/download";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-cream-50 pt-10 pb-16 md:pt-16 md:pb-24 border-b border-border-subtle">
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Text Content Column */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* Editorial Eyebrow */}
            <div className="inline-flex items-center gap-2 mb-6">
              <Badge variant="forest" size="md">
                Official Android Platform
              </Badge>
              <span className="text-xs font-semibold uppercase tracking-wider text-soil-700">
                Indian Agricultural Ecosystem
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal font-serif text-forest-950 tracking-tight leading-[1.12]">
              From the field to the buyer.
            </h1>

            {/* Supporting Copy */}
            <p className="mt-6 text-lg sm:text-xl text-charcoal-700 leading-relaxed font-light">
              AgriVision gives farmers a direct way to showcase their produce, discover agricultural information and connect with buyers.
            </p>

            {/* Actions */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <Button
                href={APK_CONFIG.downloadPath}
                download={APK_CONFIG.filename}
                variant="primary"
                size="lg"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download the App
              </Button>

              <Button href="/features" variant="outline" size="lg">
                Explore Features
              </Button>
            </div>

            {/* Grounded Specs */}
            <div className="mt-10 pt-6 border-t border-border-subtle w-full flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-charcoal-600">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-agri-600"></span>
                Farmer & Buyer Dashboards
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-wheat-600"></span>
                Live Mandi Price Feeds
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-soil-600"></span>
                Direct Phone Communication
              </span>
            </div>
          </div>

          {/* Editorial Photography Frame Column */}
          <div className="lg:col-span-6">
            <div className="relative border border-border-strong/60 p-2 sm:p-3 bg-white rounded-sm shadow-xs">
              <div className="relative aspect-[16/10] sm:aspect-[16/10] overflow-hidden rounded-xs">
                <Image
                  src="/images/hero_field.jpg"
                  alt="Rural Indian agricultural landscape with golden wheat crops at sunset"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Editorial Caption Tag */}
              <div className="mt-3 flex items-center justify-between text-[11px] text-charcoal-500 font-mono tracking-wide px-1">
                <span>RURAL AGRICULTURAL LANDSCAPE</span>
                <span className="text-soil-700 uppercase font-sans font-medium">
                  Direct Farmgate Sourcing
                </span>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
