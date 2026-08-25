import Image from "next/image";
import PageContainer from "@/components/layout/PageContainer";
import Badge from "@/components/ui/Badge";
import DownloadButton from "@/components/download/DownloadButton";
import { APK_CONFIG } from "@/data/download";

export default function DownloadHero() {
  return (
    <section className="relative overflow-hidden bg-cream-50 pt-12 pb-16 md:pt-20 md:pb-24 border-b border-border-subtle">
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Text & Action Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 mb-6">
              <Badge variant="forest" size="md">
                Official Android Build
              </Badge>
              <span className="text-xs font-semibold uppercase tracking-wider text-soil-700">
                Direct APK Distribution
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal font-serif text-forest-950 tracking-tight leading-[1.12]">
              AgriVision, in your pocket.
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-charcoal-700 leading-relaxed max-w-xl font-light">
              Download the Android application and access the AgriVision marketplace and farmer support experience from your phone.
            </p>

            {/* Direct CTA */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <DownloadButton variant="primary" size="lg" className="w-full sm:w-auto" />
            </div>

            {/* Confirmed Technical Specifications */}
            <div className="mt-8 pt-6 border-t border-border-subtle w-full flex flex-wrap items-center gap-y-3 gap-x-6 text-xs text-charcoal-600 font-medium">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-agri-600"></span>
                <span>{APK_CONFIG.platform} Package</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-wheat-600"></span>
                <span>{APK_CONFIG.minAndroidVersion}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-soil-600"></span>
                <span>Dual Farmer & Buyer Modes</span>
              </div>
            </div>
          </div>

          {/* Device Mockup Frame Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[300px] aspect-[9/18] rounded-[32px] border-4 border-forest-950 bg-forest-950 p-2.5 shadow-xl relative overflow-hidden flex flex-col justify-between">
              {/* Speaker notch */}
              <div className="w-18 h-3.5 bg-forest-900 rounded-full mx-auto mb-2 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-forest-800"></div>
              </div>

              {/* Screen Display */}
              <div className="flex-1 rounded-[22px] bg-cream-50 border border-border-subtle/50 p-5 flex flex-col items-center justify-between text-center">
                <div className="w-full">
                  <div className="relative w-14 h-14 mx-auto mb-3 bg-white p-1 rounded-sm border border-border-subtle shadow-xs">
                    <Image
                      src="/brand/agrivision-logo.png"
                      alt="AgriVision Emblem"
                      fill
                      sizes="56px"
                      className="object-contain"
                    />
                  </div>
                  <h2 className="font-serif text-lg font-bold text-forest-950">
                    AgriVision
                  </h2>
                  <p className="text-xs text-soil-700 font-medium mt-0.5">
                    Farmer & Buyer Platform
                  </p>
                </div>

                <div className="my-auto py-3 px-4 bg-cream-100 border border-border-subtle rounded-xs w-full text-xs text-charcoal-700 space-y-1.5 text-left">
                  <div className="flex items-center gap-1.5 text-forest-950 font-semibold text-[11px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-agri-600"></span>
                    <span>Ready for Installation</span>
                  </div>
                  <p className="text-[11px] text-charcoal-600 font-light">
                    Direct installation package for Android smartphones.
                  </p>
                </div>

                <div className="w-full pt-2">
                  <span className="text-[10px] font-mono text-soil-700 uppercase tracking-wider block">
                    agrivision.apk
                  </span>
                </div>
              </div>

              {/* Home bar */}
              <div className="w-24 h-1 bg-forest-800 rounded-full mx-auto mt-2"></div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
