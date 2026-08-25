import Image from "next/image";
import PageContainer from "@/components/layout/PageContainer";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { APK_CONFIG } from "@/data/download";

export default function AboutCTA() {
  return (
    <section className="py-20 md:py-28 bg-cream-50">
      <PageContainer>
        <div className="bg-forest-950 text-cream-50 rounded-sm p-8 sm:p-12 lg:p-16 border border-forest-900 relative overflow-hidden shadow-md">
          <div className="max-w-2xl relative z-10">
            <Badge variant="wheat" size="sm" className="mb-4">
              Android Platform
            </Badge>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-cream-50 leading-[1.15] mb-4">
              Experience the AgriVision platform.
            </h2>

            <p className="text-base sm:text-lg text-cream-200/80 leading-relaxed mb-8 font-light">
              Download the official Android APK to access both the Farmer and Buyer dashboards on your device.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Button
                href={APK_CONFIG.downloadPath}
                download={APK_CONFIG.filename}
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
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                {APK_CONFIG.ctaLabel}
              </Button>

              <span className="text-xs text-wheat-300/80">
                Official Release • {APK_CONFIG.minAndroidVersion}
              </span>
            </div>
          </div>

          {/* Watermark Logo */}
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
