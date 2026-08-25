import Image from "next/image";
import PageContainer from "@/components/layout/PageContainer";
import Badge from "@/components/ui/Badge";

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-cream-50 pt-12 pb-16 md:pt-20 md:pb-24 border-b border-border-subtle">
      <PageContainer>
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 mb-6">
            <Badge variant="forest" size="md">
              About AgriVision
            </Badge>
            <span className="text-xs font-semibold uppercase tracking-wider text-soil-700">
              Purpose & Architecture
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal font-serif text-forest-950 tracking-tight leading-[1.14]">
            Technology should bring agriculture closer to people.
          </h1>

          {/* Supporting Manifesto */}
          <p className="mt-8 text-lg sm:text-xl text-charcoal-700 leading-relaxed max-w-2xl font-light">
            AgriVision is designed around two inseparable halves of the agricultural ecosystem: <strong>the farmers</strong> who cultivate our food and <strong>the buyers</strong> who supply markets and communities.
          </p>

          {/* Two-Sided Ecosystem Pillar Pills */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-xl text-left">
            <div className="p-4 bg-cream-100/70 border border-border-subtle rounded-sm">
              <span className="text-[11px] font-mono uppercase tracking-wider text-agri-700 block mb-1">
                SIDE 01 / CULTIVATION
              </span>
              <h2 className="text-lg font-serif font-bold text-forest-950">
                The Farmer Interface
              </h2>
              <p className="text-xs text-charcoal-600 mt-1">
                Empowering growers with market listings, mandi price benchmarks, disease scans, and agricultural subsidies.
              </p>
            </div>

            <div className="p-4 bg-cream-100/70 border border-border-subtle rounded-sm">
              <span className="text-[11px] font-mono uppercase tracking-wider text-wheat-700 block mb-1">
                SIDE 02 / PROCUREMENT
              </span>
              <h2 className="text-lg font-serif font-bold text-forest-950">
                The Buyer Interface
              </h2>
              <p className="text-xs text-charcoal-600 mt-1">
                Providing direct access to verified harvest lots, grower credentials, and one-tap telephone communication.
              </p>
            </div>
          </div>
        </div>

        {/* Framing Landscape Photography */}
        <div className="mt-14 max-w-5xl mx-auto">
          <div className="bg-white border border-border-strong/60 p-2.5 sm:p-3.5 rounded-sm shadow-xs">
            <div className="relative aspect-[21/9] sm:aspect-[21/9] rounded-xs overflow-hidden">
              <Image
                src="/images/hero_field.jpg"
                alt="Panoramic view of agricultural wheat field in India"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover"
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-charcoal-500 px-1">
              <span>AGRIVISION ECOSYSTEM</span>
              <span className="text-soil-700 font-sans font-medium">Field-to-Market Connection</span>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
