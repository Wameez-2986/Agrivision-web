import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { FOOTER_LINKS, SITE_CONFIG } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="bg-forest-950 text-cream-100 border-t border-forest-900 mt-20">
      {/* Upper Editorial Banner */}
      <div className="border-b border-forest-900 py-12">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-6 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-sm overflow-hidden bg-white p-1">
                  <Image
                    src="/brand/logo.png"
                    alt="AgriVision"
                    fill
                    className="object-contain"
                  />
                </div>
                <span className="font-serif text-2xl font-bold tracking-tight text-cream-50">
                  AgriVision
                </span>
              </div>
              <p className="text-sm text-cream-200/80 max-w-md leading-relaxed">
                A dedicated agricultural ecosystem built for Indian farmers and buyers.
                Empowering producers with transparent mandi rates, direct market access,
                localized meteorological advisories, and instant plant health diagnosis.
              </p>
            </div>

            <div className="md:col-span-6 flex flex-col sm:flex-row sm:justify-end items-start sm:items-center gap-4">
              <div className="bg-forest-900/80 border border-forest-800 rounded-sm p-4 max-w-sm">
                <div className="text-xs font-semibold text-wheat-400 uppercase tracking-wider mb-1">
                  Android Application
                </div>
                <p className="text-xs text-cream-200/90 leading-relaxed">
                  Compatible with Android 8.0 (Oreo) and above. Dual interface for farmers and commercial buyers.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Navigation Directory */}
      <Container className="py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <h3 className="text-xs font-semibold text-wheat-400 uppercase tracking-widest mb-4">
              Farmer Dashboard
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <span className="text-cream-200/70 hover:text-wheat-300 transition-colors">
                  Agricultural Marketplace
                </span>
              </li>
              <li>
                <span className="text-cream-200/70 hover:text-wheat-300 transition-colors">
                  Live Mandi Rates
                </span>
              </li>
              <li>
                <span className="text-cream-200/70 hover:text-wheat-300 transition-colors">
                  AI Disease Detection
                </span>
              </li>
              <li>
                <span className="text-cream-200/70 hover:text-wheat-300 transition-colors">
                  Government Subsidies
                </span>
              </li>
              <li>
                <span className="text-cream-200/70 hover:text-wheat-300 transition-colors">
                  Weather & News Advisories
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-wheat-400 uppercase tracking-widest mb-4">
              Buyer Dashboard
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <span className="text-cream-200/70 hover:text-wheat-300 transition-colors">
                  Browse Harvest Listings
                </span>
              </li>
              <li>
                <span className="text-cream-200/70 hover:text-wheat-300 transition-colors">
                  Verified Farmer Directory
                </span>
              </li>
              <li>
                <span className="text-cream-200/70 hover:text-wheat-300 transition-colors">
                  Direct Farmer Mobile Contact
                </span>
              </li>
              <li>
                <span className="text-cream-200/70 hover:text-wheat-300 transition-colors">
                  Transparent Sourcing
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-wheat-400 uppercase tracking-widest mb-4">
              Platform Resources
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.download.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-cream-200/70 hover:text-wheat-300 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-wheat-400 uppercase tracking-widest mb-4">
              Contact & Inquiries
            </h3>
            <p className="text-sm text-cream-200/70 leading-relaxed mb-3">
              For technical queries, feedback, or developer notes regarding the AgriVision mobile platform:
            </p>
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="text-sm font-medium text-wheat-300 hover:text-wheat-200 transition-colors underline underline-offset-4"
            >
              {SITE_CONFIG.supportEmail}
            </a>
          </div>
        </div>
      </Container>

      {/* Bottom Hairline Legal */}
      <div className="border-t border-forest-900/80 py-6 text-xs text-cream-200/50">
        <Container>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} AgriVision Platform. Official Android Application.</p>
            <p className="text-center sm:text-right">
              Rooted in Indian Agriculture • Designed for Farmers & Buyers
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
