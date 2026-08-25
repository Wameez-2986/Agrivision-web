"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { NAV_LINKS, SITE_CONFIG } from "@/data/navigation";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream-50/95 backdrop-blur-sm border-b border-border-subtle transition-colors">
      {/* Top utility indicator */}
      <div className="bg-forest-950 text-wheat-200 text-xs py-1.5 px-4 text-center tracking-wide border-b border-forest-900">
        <span className="inline-flex items-center gap-2">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-agri-400 animate-pulse" />
          <span>Official AgriVision Android Platform & Farmer Network</span>
        </span>
      </div>

      <Container>
        <div className="flex items-center justify-between h-20">
          {/* Brand Identity */}
          <Link href="/" className="flex items-center gap-3.5 group">
            <div className="relative w-11 h-11 rounded-sm overflow-hidden border border-forest-900/20 bg-white p-1 shadow-xs">
              <Image
                src="/brand/logo.png"
                alt="AgriVision Emblem"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-tight text-forest-950 group-hover:text-forest-800 transition-colors">
                AgriVision
              </span>
              <span className="text-[11px] font-medium tracking-wider text-soil-600 uppercase">
                Farmer & Buyer Network
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-charcoal-700 hover:text-forest-900 transition-colors relative py-1 hover:after:w-full after:w-0 after:h-0.5 after:bg-agri-600 after:absolute after:bottom-0 after:left-0 after:transition-all"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Direct CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <Button
              href="/downloads/agrivision-latest.apk"
              variant="primary"
              size="sm"
            >
              <svg
                className="w-4 h-4 mr-1.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download APK
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-forest-950 hover:bg-cream-200/60 rounded-sm"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border-subtle bg-cream-50 flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-2 py-1.5 text-sm font-medium text-charcoal-800 hover:text-forest-900"
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-2 border-t border-border-subtle">
              <Button
                href="/downloads/agrivision-latest.apk"
                variant="primary"
                size="md"
                className="w-full"
              >
                Download Android APK
              </Button>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}
