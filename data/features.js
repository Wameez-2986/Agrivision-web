export const FARMER_MAJOR_FEATURE = {
  id: "marketplace",
  badge: "Primary Marketplace",
  moduleNumber: "01",
  title: "Sell What You Grow Directly from the Farm Gate",
  shortDesc:
    "The Marketplace module allows cultivators to publish harvest lots with complete ownership over pricing and volume without going through intermediary brokers.",
  fullDesc:
    "Farmers can create clean, detailed listings specifying the exact crop commodity (e.g. wheat, basmati paddy, mustard, tomatoes), available lot volume in quintals, harvest readiness timeline, and expected price per unit. The listing becomes immediately visible to registered institutional buyers across the region.",
  image: "/images/farmer_crop.jpg",
  imageCaption: "Direct Farmgate Produce Listing",
  capabilities: [
    "Simple step-by-step produce listing form",
    "Specify quantity in quintals or metric units",
    "Set expected farmgate price per quintal",
    "Define harvest availability and packaging notes",
    "Direct mobile contact displayed to verified buyers",
  ],
};

export const FARMER_SUPPORTING_FEATURES = [
  {
    id: "subsidies",
    badge: "Government Support",
    moduleNumber: "02",
    title: "Agricultural Subsidies & Schemes",
    shortDesc:
      "Know what support may be available across central and state programs.",
    fullDesc:
      "A centralized directory of governmental agricultural subsidies for solar water pumps (PM-KUSUM), micro-irrigation systems, farm mechanization equipment, and certified high-yield seed subsidies. Provides transparent eligibility criteria and direct application guidelines.",
    points: [
      "Solar pump installation subsidies (PM-KUSUM)",
      "Micro-drip and sprinkler irrigation assistance",
      "Farm mechanization and power tiller subsidies",
      "Certified seed and soil nutrient assistance",
    ],
  },
  {
    id: "weather",
    badge: "Meteorological Advisory",
    moduleNumber: "03",
    title: "Localized Weather Awareness",
    shortDesc: "Watch the sky. Plan the field.",
    fullDesc:
      "Hyper-local weather forecasts providing temperature ranges, rainfall probability, humidity, and wind speeds tailored to farming zones. Helps farmers optimize sowing, spraying, and harvest dates before changing conditions damage crops.",
    points: [
      "Real-time temperature and precipitation forecasts",
      "Multi-day rainfall probability tracking",
      "Farming-specific weather advisories",
      "Harvest and spray window planning support",
    ],
    image: "/images/weather_sky.jpg",
  },
];

export const FARMER_GRID_FEATURES = [
  {
    id: "disease-detection",
    badge: "Crop Health",
    moduleNumber: "04",
    title: "AI Disease Detection",
    tagline: "A second look at your crop.",
    desc: "Capture plant leaf photographs with your camera to receive immediate preliminary diagnostic indicators and actionable agronomic remedies.",
    image: "/images/crop_disease.jpg",
    details: [
      "Fast camera-based leaf analysis",
      "Identifies common foliar and fungal infections",
      "Actionable treatment recommendations",
    ],
  },
  {
    id: "mandi-rates",
    badge: "Price Transparency",
    moduleNumber: "05",
    title: "Live Mandi Rates",
    tagline: "Know the market before you sell.",
    desc: "Monitor prevailing APMC wholesale market modal, minimum, and maximum rates across commodities in your state and neighboring districts.",
    image: "/images/mandi_market.jpg",
    details: [
      "Daily official APMC market price feeds",
      "Filter by state, district, and commodity",
      "Compare regional market benchmark rates",
    ],
  },
  {
    id: "agricultural-news",
    badge: "Information",
    moduleNumber: "06",
    title: "Agricultural News",
    tagline: "Stay informed on field advisories.",
    desc: "Receive official bulletins, MSP announcements, pest alerts, and seasonal farming guidelines issued by agricultural departments.",
    details: [
      "Government MSP and procurement updates",
      "Regional seasonal crop alerts",
      "Official agricultural circulars",
    ],
  },
  {
    id: "my-products",
    badge: "Inventory Management",
    moduleNumber: "07",
    title: "My Products Manager",
    tagline: "Manage your active listings.",
    desc: "Update stock quantities, adjust pricing based on market fluctuations, mark lots as sold, and maintain a clear harvest inventory record.",
    details: [
      "Real-time stock status editing",
      "Price adjustments based on mandi rates",
      "Archive completed harvest transactions",
    ],
  },
];

export const BUYER_FEATURES = [
  {
    id: "browse-products",
    step: "01",
    title: "Browse Products",
    desc: "Filter produce by category (grains, pulses, oilseeds, vegetables), geographical location, harvest readiness date, and available lot quantity.",
    highlights: [
      "Multi-commodity agricultural catalog",
      "Filter by state, district, and crop variety",
      "Inspect lot volume and readiness timeline",
    ],
  },
  {
    id: "discover-farmers",
    step: "02",
    title: "Discover Farmers",
    desc: "Explore verified cultivator profiles with details on agricultural region, farm location, and past produce listing history.",
    highlights: [
      "Direct cultivator directory",
      "Regional agricultural background",
      "Produce listing credibility",
    ],
  },
  {
    id: "view-farmer-products",
    step: "03",
    title: "View Farmer-Listed Products",
    desc: "Review comprehensive harvest lot details including crop variety, packaging notes, target farmgate rate, and available volume.",
    highlights: [
      "Detailed lot specifications",
      "Transparent target pricing",
      "Packaging and pickup details",
    ],
  },
  {
    id: "contact-farmers",
    step: "04",
    title: "Contact Farmers Directly",
    desc: "Connect immediately via one-tap mobile calling to discuss quality, negotiate fair terms, and arrange logistics without broker commission fees.",
    highlights: [
      "Direct telephone connection",
      "Zero intermediary deductions",
      "Transparent peer-to-peer trade",
    ],
  },
];
