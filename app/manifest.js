export default function manifest() {
  return {
    name: "AgriVision — Agricultural Marketplace & Farmer Support",
    short_name: "AgriVision",
    description:
      "Direct agricultural marketplace connecting Indian farmers and buyers with live mandi rates, disease diagnostics, weather advisories, and subsidies.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF8F4",
    theme_color: "#0D261A",
    icons: [
      {
        src: "/brand/agrivision-logo.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/brand/agrivision-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
