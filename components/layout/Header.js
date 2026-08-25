"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import PageContainer from "@/components/layout/PageContainer";
import MobileMenu from "@/components/layout/MobileMenu";
import Button from "@/components/ui/Button";
import { NAV_LINKS } from "@/data/navigation";
import { APK_CONFIG } from "@/data/download";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-cream-50 border-b border-border-subtle transition-shadow duration-200 ${
          isScrolled ? "shadow-xs border-border-strong/50" : ""
        }`}
      >
        <PageContainer>
          <div className="flex items-center justify-between h-20">
            {/* AgriVision Brand Logo */}
            <Link
              href="/"
              className="flex items-center gap-3.5 focus-visible:outline-2 focus-visible:outline-forest-900 rounded-sm"
              aria-label="AgriVision Home"
            >
              <div className="relative w-11 h-11 rounded-sm overflow-hidden bg-white p-1 border border-border-subtle shadow-2xs">
                <Image
                  src="/brand/agrivision-logo.png"
                  alt="AgriVision Logo"
                  fill
                  sizes="44px"
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-tight text-forest-950">
                  AgriVision
                </span>
                <span className="text-[10px] font-semibold tracking-wider text-soil-700 uppercase -mt-0.5">
                  Agricultural Platform
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav
              className="hidden md:flex items-center gap-8"
              aria-label="Main Navigation"
            >
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-charcoal-700 hover:text-forest-950 transition-colors py-1.5 border-b-2 border-transparent hover:border-agri-600 focus-visible:outline-2 focus-visible:outline-forest-900 rounded-xs"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA Action */}
            <div className="hidden md:flex items-center gap-4">
              <Button
                href={APK_CONFIG.downloadPath}
                variant="primary"
                size="md"
              >
                <svg
                  className="w-4 h-4 mr-2"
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
                Download App
              </Button>
            </div>

            {/* Accessible Mobile Menu Button */}
            <div className="flex md:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 rounded-sm text-forest-950 hover:bg-cream-200/60 focus-visible:outline-2 focus-visible:outline-forest-900 cursor-pointer"
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </PageContainer>
      </header>

      {/* Accessible Mobile Menu Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navLinks={NAV_LINKS}
        ctaHref={APK_CONFIG.downloadPath}
      />
    </>
  );
}
