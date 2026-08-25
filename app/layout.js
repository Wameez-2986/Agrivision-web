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
  title: "AgriVision — Agricultural Marketplace & Farmer Intelligence Platform",
  description:
    "Official website for AgriVision: connecting Indian farmers and buyers directly, featuring live mandi rates, localized weather, government subsidies, and crop disease diagnosis.",
  icons: {
    icon: "/brand/agrivision-logo.png",
    apple: "/brand/agrivision-logo.png",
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
