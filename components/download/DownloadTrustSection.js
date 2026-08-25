import Image from "next/image";
import PageContainer from "@/components/layout/PageContainer";
import Badge from "@/components/ui/Badge";
import DownloadButton from "@/components/download/DownloadButton";

export default function DownloadTrustSection() {
  return (
    <section className="py-20 md:py-28 bg-cream-50">
      <PageContainer>
        <div className="bg-forest-950 text-cream-50 rounded-sm p-8 sm:p-12 lg:p-16 border border-forest-900 relative overflow-hidden shadow-md">
          <div className="max-w-2xl relative z-10">
            <Badge variant="wheat" size="sm" className="mb-4">
              Official Distribution
            </Badge>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-cream-50 leading-[1.15] mb-4">
              Direct and uncompromised distribution.
            </h2>

            <p className="text-base sm:text-lg text-cream-200/80 leading-relaxed mb-6 font-light">
              This website is the official direct distribution source for the AgriVision Android application package. Every build provided here comes unmodified directly from our development release pipeline.
            </p>

            <div className="space-y-2 text-xs text-wheat-200/90 mb-8 pt-4 border-t border-forest-900">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-wheat-400"></span>
                <span>Original untouched Android application package</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-wheat-400"></span>
                <span>No third-party repacking or intermediary app stores</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-wheat-400"></span>
                <span>Dual dashboard support included in a single package</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <DownloadButton variant="secondary" size="lg" />
            </div>
          </div>

          {/* Watermark Emblem */}
          <div className="absolute -right-16 -bottom-16 opacity-10 pointer-events-none hidden lg:block">
            <Image
              src="/brand/agrivision-logo.png"
              alt=""
              width={380}
              height={380}
              className="invert"
            />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
