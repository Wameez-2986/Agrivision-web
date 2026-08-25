import Image from "next/image";
import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";

export default function AppShowcase() {
  return (
    <section id="app-showcase" className="py-20 md:py-28 bg-cream-100/70 border-b border-border-subtle">
      <PageContainer>
        <SectionHeading
          eyebrow="Mobile Application Interface"
          title="Designed for high clarity in bright field conditions."
          description="The AgriVision Android app delivers intuitive dual interfaces with clear typography, high-contrast layouts, and minimal bandwidth consumption."
          align="center"
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto items-center">
          {/* Farmer Dashboard Mockup Frame */}
          <div className="bg-cream-50 border border-border-strong/60 p-6 rounded-sm shadow-xs flex flex-col items-center">
            <div className="w-full flex items-center justify-between pb-4 mb-4 border-b border-border-subtle">
              <Badge variant="forest" size="sm">
                Farmer Interface
              </Badge>
              <span className="text-xs font-mono text-soil-700">ANDROID BUILD</span>
            </div>

            {/* Phone Silhouette Frame */}
            <div className="w-full max-w-[280px] aspect-[9/18] rounded-[28px] border-4 border-forest-950 bg-forest-950 p-2 shadow-md relative overflow-hidden flex flex-col justify-between">
              {/* Speaker notch */}
              <div className="w-16 h-3.5 bg-forest-900 rounded-full mx-auto mb-2 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-forest-800"></div>
              </div>

              {/* Screenshot Area */}
              <div className="flex-1 rounded-[20px] bg-cream-50 border border-border-subtle/40 p-4 flex flex-col items-center justify-center text-center">
                <div className="relative w-12 h-12 mb-3">
                  <Image
                    src="/brand/agrivision-logo.png"
                    alt="AgriVision Logo"
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>
                <h4 className="font-serif text-base font-bold text-forest-950 mb-1">
                  Farmer Dashboard
                </h4>
                <p className="text-[11px] text-charcoal-600 leading-tight mb-4">
                  Marketplace • Mandi Rates • AI Health • Subsidies • Weather
                </p>
                <div className="py-1 px-2.5 rounded-xs bg-agri-100 text-agri-700 text-[10px] font-mono">
                  Screenshot Slot
                </div>
              </div>

              {/* Home indicator bar */}
              <div className="w-20 h-1 bg-forest-800 rounded-full mx-auto mt-2"></div>
            </div>

            <div className="mt-6 text-center">
              <h5 className="font-serif text-lg text-forest-950 font-medium">
                Producer Operational Hub
              </h5>
              <p className="text-xs text-charcoal-600 mt-1 max-w-xs">
                Instant access to listing tools, live APMC mandis, and crop diagnostic scans.
              </p>
            </div>
          </div>

          {/* Buyer Dashboard Mockup Frame */}
          <div className="bg-cream-50 border border-border-strong/60 p-6 rounded-sm shadow-xs flex flex-col items-center">
            <div className="w-full flex items-center justify-between pb-4 mb-4 border-b border-border-subtle">
              <Badge variant="wheat" size="sm">
                Buyer Interface
              </Badge>
              <span className="text-xs font-mono text-soil-700">ANDROID BUILD</span>
            </div>

            {/* Phone Silhouette Frame */}
            <div className="w-full max-w-[280px] aspect-[9/18] rounded-[28px] border-4 border-forest-950 bg-forest-950 p-2 shadow-md relative overflow-hidden flex flex-col justify-between">
              {/* Speaker notch */}
              <div className="w-16 h-3.5 bg-forest-900 rounded-full mx-auto mb-2 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-forest-800"></div>
              </div>

              {/* Screenshot Area */}
              <div className="flex-1 rounded-[20px] bg-cream-50 border border-border-subtle/40 p-4 flex flex-col items-center justify-center text-center">
                <div className="relative w-12 h-12 mb-3">
                  <Image
                    src="/brand/agrivision-logo.png"
                    alt="AgriVision Logo"
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>
                <h4 className="font-serif text-base font-bold text-forest-950 mb-1">
                  Buyer Dashboard
                </h4>
                <p className="text-[11px] text-charcoal-600 leading-tight mb-4">
                  Harvest Discovery • Farmer Directory • Direct Calling
                </p>
                <div className="py-1 px-2.5 rounded-xs bg-wheat-100 text-wheat-700 text-[10px] font-mono">
                  Screenshot Slot
                </div>
              </div>

              {/* Home indicator bar */}
              <div className="w-20 h-1 bg-forest-800 rounded-full mx-auto mt-2"></div>
            </div>

            <div className="mt-6 text-center">
              <h5 className="font-serif text-lg text-forest-950 font-medium">
                Procurement & Direct Sourcing
              </h5>
              <p className="text-xs text-charcoal-600 mt-1 max-w-xs">
                Filter verified harvests by state, crop variety, quantity, and call farmers directly.
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
