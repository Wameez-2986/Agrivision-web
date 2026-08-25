"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";

export default function MobileMenu({
  isOpen,
  onClose,
  navLinks = [],
  ctaHref = "#download",
}) {
  const menuRef = useRef(null);
  const closeButtonRef = useRef(null);

  // Close on Escape key press and lock background scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      // Focus the close button when opened
      setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 md:hidden flex"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
    >
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 bg-forest-950/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        ref={menuRef}
        className="relative ml-auto w-full max-w-xs sm:max-w-sm h-full bg-cream-50 text-charcoal-900 border-l border-border-subtle shadow-2xl flex flex-col justify-between p-6 overflow-y-auto z-10 animate-in slide-in-from-right duration-200"
      >
        {/* Header inside drawer */}
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-border-subtle">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-sm overflow-hidden bg-white p-1 border border-border-subtle shadow-xs">
                <Image
                  src="/brand/agrivision-logo.png"
                  alt="AgriVision Logo"
                  fill
                  sizes="36px"
                  className="object-contain"
                />
              </div>
              <span className="font-serif text-xl font-bold tracking-tight text-forest-950">
                AgriVision
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="p-2 rounded-sm text-charcoal-700 hover:text-forest-950 hover:bg-cream-200/60 focus-visible:outline-2 focus-visible:outline-forest-900 cursor-pointer"
              aria-label="Close navigation menu"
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="py-6 flex flex-col gap-1" aria-label="Mobile Links">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={onClose}
                className="px-3 py-3 rounded-sm text-base font-medium text-charcoal-800 hover:text-forest-950 hover:bg-cream-200/50 transition-colors border-b border-border-subtle/50"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom Drawer Actions */}
        <div className="pt-6 border-t border-border-subtle flex flex-col gap-4">
          <Button
            href={ctaHref}
            variant="primary"
            size="lg"
            className="w-full"
            onClick={onClose}
          >
            <svg
              className="w-5 h-5 mr-2"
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
            Download App
          </Button>

          <p className="text-xs text-center text-charcoal-500 font-sans">
            Official AgriVision Android Platform
          </p>
        </div>
      </div>
    </div>
  );
}
