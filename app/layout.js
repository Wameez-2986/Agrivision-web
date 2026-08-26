import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://agrivision-1.vercel.app/"
  ),
  title: {
    default: "AgriVision | Agricultural Marketplace & Farmer Support App",
    template: "%s | AgriVision",
  },
  description:
    "AgriVision connects farmers directly with buyers and provides agricultural tools including marketplace listings, subsidies, weather information, disease detection, agricultural news and live mandi rates.",
  keywords: [
    "AgriVision",
    "agricultural marketplace",
    "farmer marketplace",
    "farmers marketplace India",
    "agricultural app for farmers",
    "farmer support app",
    "agriculture app for farmers",
    "buy directly from farmers",
    "direct farmer marketplace",
    "live mandi rates",
    "crop disease detection app",
    "agriculture weather app",
    "farmer subsidy information",
    "AgriVision APK",
    "AgriVision download",
  ],
  icons: {
    icon: "/brand/agrivision-logo.png",
    apple: "/brand/agrivision-logo.png",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "AgriVision | Agricultural Marketplace & Farmer Support App",
    description:
      "AgriVision connects farmers directly with buyers and provides agricultural tools including marketplace listings, subsidies, weather information, disease detection, agricultural news and live mandi rates.",
    url: "https://agrivision.in",
    siteName: "AgriVision",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hero_field.jpg",
        width: 1200,
        height: 630,
        alt: "AgriVision — From the field to the buyer. Agricultural Marketplace & Farmer Support Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AgriVision | Agricultural Marketplace & Farmer Support App",
    description:
      "AgriVision connects farmers directly with buyers and provides agricultural tools including marketplace listings, subsidies, weather information, disease detection, agricultural news and live mandi rates.",
    images: ["/images/hero_field.jpg"],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
    yandex: process.env.NEXT_PUBLIC_YANDEX_SITE_VERIFICATION || "",
    other: {
      "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || "",
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plusJakartaSans.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-cream-50 text-charcoal-900 antialiased selection:bg-forest-800 selection:text-wheat-100">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
