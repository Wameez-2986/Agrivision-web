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
    process.env.NEXT_PUBLIC_SITE_URL || "https://agrivision.in"
  ),
  title: {
    default: "AgriVision — Agricultural Marketplace & Farmer Support",
    template: "%s | AgriVision",
  },
  description:
    "Official website for AgriVision: connecting Indian farmers and buyers directly, featuring live mandi rates, localized weather, government subsidies, and crop disease diagnosis.",
  keywords: [
    "AgriVision",
    "agriculture marketplace",
    "Indian farmers",
    "APMC mandi rates",
    "crop disease detection",
    "agricultural subsidies",
    "farmgate produce",
    "Android agricultural app",
  ],
  icons: {
    icon: "/brand/agrivision-logo.png",
    apple: "/brand/agrivision-logo.png",
  },
  openGraph: {
    title: "AgriVision — Agricultural Marketplace & Farmer Support",
    description:
      "Official website for AgriVision: connecting Indian farmers and buyers directly with live mandi rates and crop support.",
    url: "https://agrivision.in",
    siteName: "AgriVision",
    locale: "en_IN",
    type: "website",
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
