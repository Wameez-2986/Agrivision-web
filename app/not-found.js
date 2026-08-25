import Image from "next/image";
import Link from "next/link";
import PageContainer from "@/components/layout/PageContainer";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export const metadata = {
  title: "Page Not Found (404) — AgriVision",
  description:
    "The requested page could not be found. Navigate back to the AgriVision homepage, features, or APK download portal.",
};

export default function NotFound() {
  return (
    <div className="py-20 md:py-32 bg-cream-50 flex items-center min-h-[70vh]">
      <PageContainer size="narrow">
        <div className="bg-cream-100/70 border border-border-subtle p-8 sm:p-12 rounded-sm text-center flex flex-col items-center shadow-xs">
          <div className="relative w-16 h-16 mb-4 bg-white p-2 rounded-sm border border-border-subtle shadow-2xs">
            <Image
              src="/brand/agrivision-logo.png"
              alt="AgriVision Logo"
              fill
              sizes="64px"
              className="object-contain"
            />
          </div>

          <Badge variant="soil" size="md" className="mb-4">
            Error 404
          </Badge>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-forest-950 tracking-tight mb-4">
            Page not found.
          </h1>

          <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed max-w-md mb-8 font-light">
            The page you are looking for might have been moved, renamed, or is temporarily unavailable. Explore our verified routes below:
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 w-full">
            <Button href="/" variant="primary" size="md">
              Return Home
            </Button>
            <Button href="/features" variant="outline" size="md">
              Explore Features
            </Button>
            <Button href="/download" variant="secondary" size="md">
              Download App
            </Button>
          </div>

          <div className="mt-10 pt-6 border-t border-border-subtle w-full flex flex-wrap items-center justify-center gap-6 text-xs text-charcoal-500 font-mono">
            <Link href="/how-it-works" className="hover:text-forest-950 underline">
              How It Works
            </Link>
            <span>•</span>
            <Link href="/faq" className="hover:text-forest-950 underline">
              FAQ
            </Link>
            <span>•</span>
            <Link href="/contact" className="hover:text-forest-950 underline">
              Support
            </Link>
          </div>
        </div>
      </PageContainer>
    </div>
  );
}
