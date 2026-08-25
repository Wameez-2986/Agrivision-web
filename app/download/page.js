import DownloadHero from "@/components/download/DownloadHero";
import QRCodeSection from "@/components/download/QRCodeSection";
import AppScreenshots from "@/components/download/AppScreenshots";
import InstallationGuide from "@/components/download/InstallationGuide";
import DownloadTrustSection from "@/components/download/DownloadTrustSection";
import SoftwareAppSchema from "@/components/seo/SoftwareAppSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata = {
  title: {
    absolute: "Download AgriVision APK | Android Agriculture App",
  },
  description:
    "Download the official AgriVision Android APK. Access live APMC mandi rates, AI crop disease diagnostics, weather advisories, and the farmgate marketplace.",
  alternates: {
    canonical: "/download",
  },
  openGraph: {
    title: "Download AgriVision APK | Android Agriculture App",
    description:
      "Download the official AgriVision Android APK. Access live APMC mandi rates, AI crop disease diagnostics, weather advisories, and the farmgate marketplace.",
    url: "/download",
  },
};

export default function DownloadPage() {
  return (
    <>
      <SoftwareAppSchema />
      <BreadcrumbSchema items={[{ name: "Download", url: "/download" }]} />
      <div className="flex flex-col">
        <DownloadHero />
        <QRCodeSection />
        <AppScreenshots />
        <InstallationGuide />
        <DownloadTrustSection />
      </div>
    </>
  );
}
