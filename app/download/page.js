import DownloadHero from "@/components/download/DownloadHero";
import QRCodeSection from "@/components/download/QRCodeSection";
import AppScreenshots from "@/components/download/AppScreenshots";
import InstallationGuide from "@/components/download/InstallationGuide";
import DownloadTrustSection from "@/components/download/DownloadTrustSection";

export const metadata = {
  title: "Download AgriVision APK — Official Android Application",
  description:
    "Download the official AgriVision Android APK. Access both Farmer and Buyer dashboards with live mandi prices, AI crop disease detection, and direct market access.",
};

export default function DownloadPage() {
  return (
    <div className="flex flex-col">
      <DownloadHero />
      <QRCodeSection />
      <AppScreenshots />
      <InstallationGuide />
      <DownloadTrustSection />
    </div>
  );
}
