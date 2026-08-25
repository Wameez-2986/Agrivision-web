import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Home() {
  return (
    <div className="flex flex-col gap-24 py-12 md:py-16">
      {/* Editorial Hero Section */}
      <section className="relative overflow-hidden pt-4 pb-12">
        <Container>
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            {/* Top Eyebrow */}
            <div className="inline-flex items-center gap-2 mb-6">
              <Badge variant="forest" size="md">
                Official Android Application
              </Badge>
              <span className="text-xs font-semibold uppercase tracking-wider text-soil-700">
                Built for Indian Agriculture
              </span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal font-serif text-forest-950 tracking-tight leading-[1.12]">
              Direct market access and field intelligence for Indian agriculture.
            </h1>

            {/* Subtitle / Manifesto */}
            <p className="mt-8 text-lg sm:text-xl text-charcoal-700 leading-relaxed max-w-2xl font-light">
              AgriVision bridges the gap between farmers and buyers. Experience transparent mandi pricing, localized weather alerts, AI-driven crop disease diagnostics, and direct communication without intermediaries.
            </p>

            {/* CTA Group */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md">
              <Button
                href="/downloads/agrivision-latest.apk"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download Android APK
              </Button>

              <Button
                href="#dashboards"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                Explore Dashboards
              </Button>
            </div>

            {/* App Spec Footnote */}
            <div className="mt-8 flex items-center justify-center gap-6 text-xs text-charcoal-500 font-medium">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-agri-600"></span>
                Two Specialized Dashboards
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-wheat-600"></span>
                Direct Mobile Contact
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-soil-600"></span>
                Zero Brokerage Fees
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Overview & Dual Dashboard Foundation */}
      <section id="dashboards" className="border-y border-border-subtle bg-cream-100/60 py-20">
        <Container>
          <SectionHeading
            eyebrow="Dual Interface Architecture"
            title="Tailored experiences for producers and institutional buyers."
            description="The AgriVision Android application provides two distinct operational modes designed specifically for the unique workflows of agricultural producers and commercial buyers."
            align="center"
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Farmer Experience Card */}
            <div className="bg-cream-50 border border-border-subtle p-8 sm:p-10 flex flex-col justify-between relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-agri-600"></div>
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="agri">Farmer Interface</Badge>
                  <span className="text-xs text-soil-700 font-mono">01 / PRODUCER</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif text-forest-950 mb-3">
                  Farmer Dashboard
                </h3>
                <p className="text-sm text-charcoal-600 leading-relaxed mb-6">
                  Comprehensive management suite empowering farmers with real-time market data, crop health assistance, and direct sales listings.
                </p>

                <div className="border-t border-border-subtle pt-6">
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-forest-900 mb-4">
                    Core Dashboard Modules:
                  </h4>
                  <ul className="space-y-3 text-sm text-charcoal-700">
                    <li className="flex items-start gap-2.5">
                      <span className="text-agri-600 font-bold">✓</span>
                      <div>
                        <strong>Marketplace:</strong> List fresh harvest crops with quantity and pricing.
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-agri-600 font-bold">✓</span>
                      <div>
                        <strong>Live Mandi Rates:</strong> Monitor regional agricultural mandi market prices.
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-agri-600 font-bold">✓</span>
                      <div>
                        <strong>AI Disease Detection:</strong> Scan leaf photos for instant diagnostic feedback.
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-agri-600 font-bold">✓</span>
                      <div>
                        <strong>Subsidies & Schemes:</strong> Access verified central and state agricultural subsidies.
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-agri-600 font-bold">✓</span>
                      <div>
                        <strong>Weather & News:</strong> Receive localized farming advisories and market news.
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-agri-600 font-bold">✓</span>
                      <div>
                        <strong>My Products:</strong> Manage active listings and track inventory in real-time.
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border-subtle/80 flex items-center justify-between">
                <span className="text-xs text-charcoal-500">Self-sufficient producer ecosystem</span>
                <Button href="#farmer-experience" variant="ghost" size="sm">
                  Learn more →
                </Button>
              </div>
            </div>

            {/* Buyer Experience Card */}
            <div className="bg-cream-50 border border-border-subtle p-8 sm:p-10 flex flex-col justify-between relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-wheat-500"></div>
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="wheat">Buyer Interface</Badge>
                  <span className="text-xs text-soil-700 font-mono">02 / BUYER</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif text-forest-950 mb-3">
                  Buyer Dashboard
                </h3>
                <p className="text-sm text-charcoal-600 leading-relaxed mb-6">
                  Streamlined procurement engine allowing wholesalers, retailers, and bulk purchasers to discover harvests and connect directly with farmers.
                </p>

                <div className="border-t border-border-subtle pt-6">
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-forest-900 mb-4">
                    Core Dashboard Modules:
                  </h4>
                  <ul className="space-y-3 text-sm text-charcoal-700">
                    <li className="flex items-start gap-2.5">
                      <span className="text-wheat-600 font-bold">✓</span>
                      <div>
                        <strong>Browse Products:</strong> Filter produce by category, harvest date, and region.
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-wheat-600 font-bold">✓</span>
                      <div>
                        <strong>Registered Farmers Directory:</strong> View verified farmer profiles and credentials.
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-wheat-600 font-bold">✓</span>
                      <div>
                        <strong>Farmer Listings:</strong> Inspect produce details, available quantities, and location.
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-wheat-600 font-bold">✓</span>
                      <div>
                        <strong>Direct Mobile Contact:</strong> Call or message growers directly without broker barriers.
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-wheat-600 font-bold">✓</span>
                      <div>
                        <strong>Transparent Pricing:</strong> Negotiate fair, mutually beneficial rates on real farm gates.
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border-subtle/80 flex items-center justify-between">
                <span className="text-xs text-charcoal-500">Transparent direct procurement</span>
                <Button href="#buyer-experience" variant="ghost" size="sm">
                  Learn more →
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Agricultural Intelligence & Value Pillars */}
      <section id="features" className="py-12">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Platform Philosophy"
                title="Ground truth technology for everyday agriculture."
                description="Built around the actual realities of Indian agricultural trade — fast mobile access, transparent pricing, and practical agronomic decision support."
              />
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="p-6 bg-cream-100/50 border border-border-subtle rounded-sm">
                <div className="w-10 h-10 rounded-sm bg-forest-900 text-wheat-100 flex items-center justify-center font-serif text-lg mb-4">
                  ₹
                </div>
                <h4 className="text-lg font-serif text-forest-950 font-semibold mb-2">
                  Live Mandi Transparency
                </h4>
                <p className="text-sm text-charcoal-600 leading-relaxed">
                  Real-time market price feeds so farmers and buyers stay informed with current APMC market valuations across commodities.
                </p>
              </div>

              <div className="p-6 bg-cream-100/50 border border-border-subtle rounded-sm">
                <div className="w-10 h-10 rounded-sm bg-agri-700 text-cream-50 flex items-center justify-center font-serif text-lg mb-4">
                  🌱
                </div>
                <h4 className="text-lg font-serif text-forest-950 font-semibold mb-2">
                  Instant Crop Health Scan
                </h4>
                <p className="text-sm text-charcoal-600 leading-relaxed">
                  Visual plant disease diagnosis using camera input to detect early-stage crop infections and suggest remedy pathways.
                </p>
              </div>

              <div className="p-6 bg-cream-100/50 border border-border-subtle rounded-sm">
                <div className="w-10 h-10 rounded-sm bg-wheat-600 text-forest-950 flex items-center justify-center font-serif text-lg mb-4">
                  📞
                </div>
                <h4 className="text-lg font-serif text-forest-950 font-semibold mb-2">
                  Direct Farmer Contact
                </h4>
                <p className="text-sm text-charcoal-600 leading-relaxed">
                  No hidden contact gates or transactional commission locks. Buyers connect directly via verified phone numbers.
                </p>
              </div>

              <div className="p-6 bg-cream-100/50 border border-border-subtle rounded-sm">
                <div className="w-10 h-10 rounded-sm bg-soil-700 text-cream-50 flex items-center justify-center font-serif text-lg mb-4">
                  🏛️
                </div>
                <h4 className="text-lg font-serif text-forest-950 font-semibold mb-2">
                  Subsidy Directory & Weather
                </h4>
                <p className="text-sm text-charcoal-600 leading-relaxed">
                  Centralized information on government agricultural schemes and localized weather forecasts to plan sowing and harvesting.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Editorial APK Download Banner */}
      <section id="download-guide" className="py-12">
        <Container>
          <div className="bg-forest-950 text-cream-50 rounded-sm p-8 sm:p-12 lg:p-16 border border-forest-900 relative overflow-hidden">
            <div className="relative z-10 max-w-2xl">
              <Badge variant="wheat" size="sm" className="mb-4">
                Android Release
              </Badge>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-cream-50 leading-tight mb-4">
                Install AgriVision on your Android device.
              </h2>
              <p className="text-base sm:text-lg text-cream-200/80 leading-relaxed mb-8">
                Download the official APK package to access both Farmer and Buyer dashboards. Simple installation with no account lock-in.
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Button
                  href="/downloads/agrivision-latest.apk"
                  variant="secondary"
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
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Download AgriVision APK
                </Button>

                <span className="text-xs text-wheat-300/80">
                  Version 1.0 • Android 8.0+ Required
                </span>
              </div>
            </div>

            {/* Subtle watermark emblem in background */}
            <div className="absolute -right-12 -bottom-12 opacity-10 pointer-events-none hidden md:block">
              <Image
                src="/brand/logo.png"
                alt=""
                width={360}
                height={360}
                className="invert"
              />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
