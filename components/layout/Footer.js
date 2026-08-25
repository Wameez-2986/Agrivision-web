import Image from "next/image";
import Link from "next/link";
import PageContainer from "@/components/layout/PageContainer";
import { FOOTER_SECTIONS, SITE_INFO } from "@/data/navigation";

export default function Footer() {
  return (
    <footer
      className="bg-forest-950 text-cream-100 border-t border-forest-900 mt-auto"
      role="contentinfo"
    >
      <PageContainer className="py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col gap-5">
            <Link
              href="/"
              className="flex items-center gap-3.5 focus-visible:outline-2 focus-visible:outline-wheat-400 rounded-sm w-fit"
            >
              <div className="relative w-10 h-10 rounded-sm overflow-hidden bg-white p-1">
                <Image
                  src="/brand/agrivision-logo.png"
                  alt="AgriVision Logo"
                  fill
                  sizes="40px"
                  className="object-contain"
                />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-cream-50">
                {SITE_INFO.name}
              </span>
            </Link>

            <p className="text-sm text-cream-200/80 leading-relaxed max-w-sm">
              {SITE_INFO.description}
            </p>
          </div>

          {/* Links Directory */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {/* Navigation Column */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-wheat-400 mb-4">
                Navigation
              </h3>
              <ul className="space-y-3 text-sm">
                {FOOTER_SECTIONS.navigation.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-cream-200/70 hover:text-wheat-300 transition-colors focus-visible:outline-2 focus-visible:outline-wheat-400 rounded-xs"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Column */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-wheat-400 mb-4">
                Support
              </h3>
              <ul className="space-y-3 text-sm">
                {FOOTER_SECTIONS.support.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-cream-200/70 hover:text-wheat-300 transition-colors focus-visible:outline-2 focus-visible:outline-wheat-400 rounded-xs"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Column */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-wheat-400 mb-4">
                Legal
              </h3>
              <ul className="space-y-3 text-sm">
                {FOOTER_SECTIONS.legal.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-cream-200/70 hover:text-wheat-300 transition-colors focus-visible:outline-2 focus-visible:outline-wheat-400 rounded-xs"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Download Column */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-wheat-400 mb-4">
                Download
              </h3>
              <ul className="space-y-3 text-sm">
                {FOOTER_SECTIONS.download.map((item) => (
                  <li key={item.name}>
                    {item.isDownload ? (
                      <a
                        href={item.href}
                        download
                        className="text-cream-200/70 hover:text-wheat-300 transition-colors focus-visible:outline-2 focus-visible:outline-wheat-400 rounded-xs inline-flex items-center gap-1.5"
                      >
                        <span>{item.name}</span>
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-cream-200/70 hover:text-wheat-300 transition-colors focus-visible:outline-2 focus-visible:outline-wheat-400 rounded-xs inline-flex items-center gap-1.5"
                      >
                        <span>{item.name}</span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Hairline Border & Copyright */}
        <div className="mt-16 pt-8 border-t border-forest-900 text-xs text-cream-200/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>{SITE_INFO.copyright}</p>
          <p className="text-center sm:text-right">
            Official Mobile Application & Agricultural Intelligence Network
          </p>
        </div>
      </PageContainer>
    </footer>
  );
}
