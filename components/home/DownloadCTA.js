import Image from "next/image";
import PageContainer from "@/components/layout/PageContainer";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { APK_CONFIG } from "@/data/download";

export default function DownloadCTA() {
  return (
    <section id="download" className="py-20 md:py-28 bg-cream-50">
      <PageContainer>
        <div className="bg-forest-950 text-cream-50 rounded-sm p-8 sm:p-12 lg:p-16 border border-forest-900 relative overflow-hidden shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-8 flex flex-col items-start">
              <Badge variant="wheat" size="sm" className="mb-4">
                Android Package
              </Badge>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-cream-50 leading-[1.15] mb-4">
                Take AgriVision with you.
              </h2>

              <p className="text-base sm:text-lg text-cream-200/80 leading-relaxed max-w-xl mb-8 font-light">
                Download the Android application and access the AgriVision experience from your phone. Built with high readability for outdoor field use.
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full sm:w-auto">
                <Button
                  href={APK_CONFIG.downloadPath}
                  download={APK_CONFIG.filename}
                  variant="secondary"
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
                    aria-hidden="true"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  {APK_CONFIG.ctaLabel}
                </Button>

                <div className="text-xs text-wheat-300/80 sm:ml-2">
                  <p className="font-mono">{APK_CONFIG.filename}</p>
                  <p>{APK_CONFIG.minAndroidVersion}</p>
                </div>
              </div>
            </div>

            {/* Quick 3-Step Install Guide Box */}
            <div className="lg:col-span-4 bg-forest-900/90 border border-forest-800 p-6 rounded-sm text-xs text-cream-200/90 space-y-3">
              <div className="text-[11px] font-mono text-wheat-400 uppercase tracking-widest pb-2 border-b border-forest-800">
                Installation Guide
              </div>
              <div className="flex items-start gap-2.5">
                <span className="font-mono font-bold text-wheat-400">1.</span>
                <span>Tap <strong>Download AgriVision</strong> to save the APK.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="font-mono font-bold text-wheat-400">2.</span>
                <span>Open downloaded file and allow <em>Install from Unknown Sources</em> if prompted.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="font-mono font-bold text-wheat-400">3.</span>
                <span>Launch the app and select <strong>Farmer</strong> or <strong>Buyer</strong> mode.</span>
              </div>
            </div>
          </div>

          {/* Background Watermark */}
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
