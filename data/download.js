export const APK_CONFIG = {
  filename: "agrivision.apk",
  downloadPath: "/downloads/agrivision.apk",
  platform: "Android",
  minAndroidVersion: "Android 8.0 (Oreo) & Above",
  appName: "AgriVision",
  packageType: "Official Android APK",
  ctaLabel: "Download AgriVision APK",
};

export const INSTALLATION_STEPS = [
  {
    step: "01",
    title: "Download the APK",
    desc: "Tap the 'Download AgriVision APK' button to download the latest official package directly to your Android device.",
  },
  {
    step: "02",
    title: "Open the downloaded APK",
    desc: "Once the download completes, open your browser notifications or your device's Downloads folder and tap the agrivision.apk file.",
  },
  {
    step: "03",
    title: "Allow installation permissions if prompted",
    desc: "If Android displays an installation prompt from your browser or file manager, follow the device instructions to permit installation from this source.",
  },
  {
    step: "04",
    title: "Install AgriVision",
    desc: "Tap 'Install' on the system package installer prompt and wait a few seconds for the application setup to complete.",
  },
  {
    step: "05",
    title: "Open AgriVision",
    desc: "Launch AgriVision from your home screen or app drawer. Select Farmer or Buyer mode and log in with your mobile phone number.",
  },
];

export const SCREENSHOTS_CATALOG = [
  {
    id: "farmer-dashboard",
    title: "Farmer Dashboard",
    category: "Farmer Mode",
    filename: "farmer-dashboard.png",
    desc: "Central operational overview with quick access to marketplace, mandi rates, disease scanner, and weather.",
  },
  {
    id: "marketplace",
    title: "Agricultural Marketplace",
    category: "Farmer Mode",
    filename: "marketplace.png",
    desc: "Browse and manage active produce listings with quantity in quintals and farmgate price per unit.",
  },
  {
    id: "add-product",
    title: "Add Product Listing",
    category: "Farmer Mode",
    filename: "add-product.png",
    desc: "Simple listing creation flow to publish crop variety, harvest date, volume, and target pricing.",
  },
  {
    id: "mandi-rates",
    title: "Live Mandi Rates",
    category: "Farmer Mode",
    filename: "mandi-rates.png",
    desc: "Real-time modal, minimum, and maximum APMC price feeds filtered by state, district, and crop commodity.",
  },
  {
    id: "disease-detection",
    title: "AI Disease Detection",
    category: "Farmer Mode",
    filename: "disease-detection.png",
    desc: "Camera-based leaf scanning tool providing instant plant health diagnostics and agronomic treatment steps.",
  },
  {
    id: "subsidies",
    title: "Government Subsidies",
    category: "Farmer Mode",
    filename: "subsidies.png",
    desc: "Comprehensive directory of central and state agricultural support schemes for pumps, machinery, and seeds.",
  },
  {
    id: "weather",
    title: "Weather Advisories",
    category: "Farmer Mode",
    filename: "weather.png",
    desc: "Localized micro-climate temperature, rainfall probability, and wind forecast alerts.",
  },
  {
    id: "buyer-dashboard",
    title: "Buyer Dashboard",
    category: "Buyer Mode",
    filename: "buyer-dashboard.png",
    desc: "Procurement hub allowing institutional and bulk buyers to discover fresh crops and verified growers.",
  },
  {
    id: "products",
    title: "Browse Products",
    category: "Buyer Mode",
    filename: "products.png",
    desc: "Filter harvest lots by crop type, regional market, lot quantity, and harvest readiness.",
  },
  {
    id: "farmers",
    title: "Registered Farmers",
    category: "Buyer Mode",
    filename: "farmers.png",
    desc: "Direct cultivator directory with farm locations, credibility history, and direct phone calling.",
  },
  {
    id: "login",
    title: "Mobile Login",
    category: "Authentication",
    filename: "login.png",
    desc: "Fast and secure phone number authentication with instantaneous dashboard selection.",
  },
];
