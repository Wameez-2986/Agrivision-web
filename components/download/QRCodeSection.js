import PageContainer from "@/components/layout/PageContainer";
import Badge from "@/components/ui/Badge";

export default function QRCodeSection() {
  return (
    <section className="py-16 md:py-24 bg-cream-100/60 border-b border-border-subtle">
      <PageContainer size="narrow">
        <div className="bg-cream-50 border border-border-subtle p-8 sm:p-10 rounded-sm shadow-xs flex flex-col md:flex-row items-center gap-8 justify-between">
          <div className="flex flex-col items-start text-left max-w-md">
            <Badge variant="soil" size="sm" className="mb-3">
              Desktop-to-Mobile Scan
            </Badge>

            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 mb-3">
              Scan with your phone to download immediately.
            </h2>

            <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-light">
              Viewing AgriVision from your laptop or desktop? Open your Android camera or QR scanner to open this download page directly on your smartphone.
            </p>

            <div className="mt-4 pt-3 border-t border-border-subtle text-[11px] font-mono text-soil-700">
              Direct Link: /download
            </div>
          </div>

          {/* Crisp Vector QR Code */}
          <div className="p-4 bg-white border border-border-strong/60 rounded-sm shadow-xs flex-shrink-0 flex flex-col items-center">
            <svg
              className="w-40 h-40 text-forest-950"
              viewBox="0 0 100 100"
              fill="currentColor"
              aria-label="QR Code linking to AgriVision Download Portal"
            >
              {/* Outer Position Squares */}
              {/* Top-Left */}
              <rect x="10" y="10" width="24" height="24" rx="2" fill="#0D261A" />
              <rect x="14" y="14" width="16" height="16" rx="1" fill="#FAF8F4" />
              <rect x="18" y="18" width="8" height="8" rx="0.5" fill="#0D261A" />

              {/* Top-Right */}
              <rect x="66" y="10" width="24" height="24" rx="2" fill="#0D261A" />
              <rect x="70" y="14" width="16" height="16" rx="1" fill="#FAF8F4" />
              <rect x="74" y="18" width="8" height="8" rx="0.5" fill="#0D261A" />

              {/* Bottom-Left */}
              <rect x="10" y="66" width="24" height="24" rx="2" fill="#0D261A" />
              <rect x="14" y="70" width="16" height="16" rx="1" fill="#FAF8F4" />
              <rect x="18" y="74" width="8" height="8" rx="0.5" fill="#0D261A" />

              {/* Data Matrix Elements */}
              <rect x="40" y="12" width="6" height="6" fill="#0D261A" />
              <rect x="50" y="12" width="6" height="6" fill="#0D261A" />
              <rect x="44" y="22" width="8" height="4" fill="#0D261A" />
              <rect x="56" y="20" width="4" height="8" fill="#0D261A" />

              <rect x="12" y="40" width="8" height="4" fill="#0D261A" />
              <rect x="24" y="44" width="6" height="6" fill="#0D261A" />
              <rect x="12" y="52" width="6" height="8" fill="#0D261A" />

              {/* Center Target & Agri Emblem */}
              <rect x="40" y="40" width="20" height="20" rx="3" fill="#0D261A" />
              <rect x="43" y="43" width="14" height="14" rx="2" fill="#C29B38" />
              <rect x="47" y="47" width="6" height="6" fill="#0D261A" />

              <rect x="66" y="42" width="8" height="6" fill="#0D261A" />
              <rect x="78" y="40" width="10" height="4" fill="#0D261A" />
              <rect x="72" y="52" width="16" height="6" fill="#0D261A" />

              <rect x="40" y="66" width="8" height="6" fill="#0D261A" />
              <rect x="52" y="68" width="6" height="12" fill="#0D261A" />
              <rect x="42" y="78" width="6" height="10" fill="#0D261A" />
              <rect x="66" y="68" width="10" height="6" fill="#0D261A" />
              <rect x="80" y="76" width="8" height="12" fill="#0D261A" />
              <rect x="66" y="82" width="10" height="6" fill="#0D261A" />
            </svg>
            <span className="text-[10px] font-mono text-charcoal-500 mt-2 font-medium">
              SCAN ON ANDROID
            </span>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
