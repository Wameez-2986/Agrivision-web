<div align="center">
  <img src="public/brand/agrivision-logo.png" alt="AgriVision Logo" width="96" height="96" />
  <h1>AgriVision</h1>
  <p><strong>Agricultural Marketplace & Farmer Support Platform</strong></p>
  <p>Official public website and APK distribution portal for the AgriVision Android application.</p>
</div>

---

## Overview

**AgriVision** is an agricultural marketplace and farmer intelligence mobile platform designed to bridge the gap between Indian cultivators and commercial buyers. The platform provides direct market access without intermediary broker commissions, alongside practical daily field intelligence tools.

The platform is architected around two dedicated user roles:

### Farmer Capabilities
* **Agricultural Marketplace**: Create and publish harvest listings directly from the farm gate.
* **Price & Quantity Management**: Specify available volume in quintals and set target unit pricing.
* **Live Mandi Rates**: Track daily modal, minimum, and maximum wholesale APMC benchmark prices across regional markets and commodities.
* **AI Crop Disease Detection**: Camera-based leaf photography diagnostics providing preliminary indicators and agronomic remedy suggestions.
* **Government Subsidies Directory**: Plain-language summaries and application pathways for central and state agricultural support schemes (solar pumps, micro-irrigation, mechanization, seeds).
* **Localized Weather Advisories**: Micro-climate temperature, rainfall probability, and wind conditions for field planning.
* **Agricultural News & Bulletins**: Official agricultural circulars, MSP updates, and pest alerts from government departments.
* **My Products Manager**: Manage active produce listings, adjust stock quantities, and record completed transactions.

### Buyer Capabilities
* **Browse Agricultural Products**: Filter crop lots by category (grains, pulses, oilseeds, vegetables), state, district, and readiness date.
* **Discover Registered Farmers**: Browse verified cultivator credentials and regional farming origins.
* **Inspect Farmer-Listed Products**: View detailed lot specifications, target farmgate prices, packaging details, and harvest volume.
* **Direct Telephone Contact**: Connect directly via one-tap phone calls to negotiate purchase terms and arrange logistics without broker deductions.

---

## Website Purpose

This repository contains the official, public-facing website for AgriVision. It serves as:
1. The **educational and brand authority portal** explaining the dual-dashboard agricultural ecosystem.
2. The **official APK distribution hub** providing direct downloads and installation instructions for Android users.
3. A **data-driven reference** cataloging platform features, workflows, live mandi concepts, and FAQ assistance.

---

## Website Features & Routes

| Route | Title | Description | Structured Data |
|---|---|---|---|
| `/` | `AgriVision \| Agricultural Marketplace & Farmer Support App` | Official homepage featuring agricultural editorial narrative, ecosystem breakdown, direct trade model, interface previews, and APK download callout. | `Organization`, `WebSite`, `SoftwareApplication` |
| `/about` | `About AgriVision \| Connecting Farmers and Buyers` | Mission, agricultural realities, farmer perspective, buyer perspective, and disintermediation philosophy. | `BreadcrumbList` |
| `/features` | `AgriVision Features \| Marketplace, Weather, Mandi Rates & More` | Comprehensive 11-module breakdown across 3 visual tiers for Farmers (7 modules) and dedicated Buyer sourcing workflows (4 modules). | `BreadcrumbList` |
| `/how-it-works` | `How AgriVision Works \| Farmers & Buyers` | Step-by-step operational workflows (01-05 for Farmers, 01-05 for Buyers) and physical lifecycle storytelling (`Field → Farmer → Product → AgriVision → Buyer`). | `BreadcrumbList` |
| `/download` | `Download AgriVision APK \| Android Agriculture App` | Official Android APK download portal with vector QR code for desktop-to-mobile scanning, phone mockup previews, 11-module screenshot gallery, and 5-step verified installation guide. | `SoftwareApplication`, `BreadcrumbList` |
| `/faq` | `AgriVision FAQ \| Agriculture App & Marketplace Questions` | Categorized, keyboard-accessible accordion answering 11 verified questions across platform capabilities, data accuracy, and APK setup. | `FAQPage`, `BreadcrumbList` |
| `/contact` | `Contact AgriVision \| Support & App Information` | Official support channels for technical bug reports (`support@agrivision.in`) and general platform inquiries (`contact@agrivision.in`). | `BreadcrumbList` |
| `/privacy` | `AgriVision Privacy Policy` | Structured 10-clause data practices document detailing account information, produce listings, camera diagnostics, direct telephone sharing, data retention, and user rights. | `BreadcrumbList` |
| `/terms` | `AgriVision Terms & Conditions` | Comprehensive 13-clause user agreement covering marketplace guidelines, farmer responsibilities, buyer conduct, direct trade disclaimers, and intellectual property. | `BreadcrumbList` |
| `/sitemap.xml` | Dynamic XML Sitemap | Auto-generated XML sitemap containing all 9 indexable canonical routes with priority and change frequencies. | XML Sitemap Protocol |
| `/robots.txt` | Crawler Directives | Allows full public search engine crawling and references the dynamic XML sitemap. | Robots Exclusion Standard |
| `/manifest.webmanifest` | Web App Manifest | Progressive web app manifest specifying icons, standalone display mode, and brand theme colors. | W3C Web Manifest |
| Custom `404` | `Page Not Found (404) — AgriVision` | Accessible, branded error recovery page directing lost visitors back to Home, Features, or Download. | N/A |

---

## Technology Stack

* **Framework**: [Next.js](https://nextjs.org/) `16.3.2` (App Router)
* **UI Library**: [React](https://react.dev/) `19.2.8`
* **Styling**: [Tailwind CSS](https://tailwindcss.com/) `v4` (`@tailwindcss/postcss`)
* **Language**: JavaScript (ES6+ / JSX)
* **Typography**: Google Fonts via `next/font` ([Newsreader](https://fonts.google.com/specimen/Newsreader) serif for editorial headings, [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) sans-serif for UI text)
* **Code Quality**: [ESLint](https://eslint.org/) `v9` with Next.js Core Web Vitals config

---

## Design System

The website uses an **agricultural editorial design language** tailored to the Indian agricultural context rather than a generic SaaS aesthetic.

### Core Color Palette
* **Deep Forest Green** (`#07150E`, `#0D261A`, `#143A28`): Structural authority, primary headings, dark mode cards, and CTA containers.
* **Agricultural Green** (`#18522F`, `#1E663B`, `#26804A`): Accent badges, producer module markers, active interactive elements.
* **Muted Wheat / Gold** (`#C29B38`, `#D8B75B`, `#EBDCB9`): Harvest highlights, buyer module badges, decorative borders.
* **Warm Cream** (`#FAF8F4`, `#F4EFE6`, `#EAE3D5`): Surface backgrounds, page sections, reading containers.
* **Soil Brown** (`#3A2A22`, `#4D382D`, `#6E5041`): Secondary module accents, eyebrow labels, metadata tags.
* **Charcoal** (`#171A18`, `#262B28`, `#39423C`): High-legibility body typography optimized for outdoor sunlight reading.

### Design Tokens
Global styles, color tokens, and font variables are configured via `@theme` inside `app/globals.css`.

---

## Repository Structure

```text
agrivision/
├── app/
│   ├── about/
│   │   └── page.js                   # Dedicated About page route
│   ├── contact/
│   │   └── page.js                   # Support & Contact route
│   ├── download/
│   │   └── page.js                   # Official APK Download portal
│   ├── faq/
│   │   └── page.js                   # Categorized FAQ route
│   ├── features/
│   │   └── page.js                   # 11-module Features route
│   ├── how-it-works/
│   │   └── page.js                   # 5-step Workflows route
│   ├── privacy/
│   │   └── page.js                   # Privacy Policy route
│   ├── terms/
│   │   └── page.js                   # Terms & Conditions route
│   ├── globals.css                   # Tailwind v4 theme tokens & styles
│   ├── layout.js                     # Root layout with fonts, header, footer & SEO
│   ├── manifest.js                   # Dynamic Web App Manifest generator
│   ├── not-found.js                  # Custom branded 404 recovery page
│   ├── page.js                       # Homepage route
│   ├── robots.js                     # Dynamic robots.txt generator
│   └── sitemap.js                    # Dynamic sitemap.xml generator
│
├── components/
│   ├── about/                        # Modular About components
│   ├── contact/                      # Modular Contact components
│   ├── download/                     # Modular Download components (QR, Gallery, Guide)
│   ├── faq/                          # Accessible FAQ Accordion & Hero
│   ├── features/                     # Hierarchical Feature sections & grids
│   ├── home/                         # Modular Homepage sections
│   ├── how-it-works/                 # 5-step Workflow components & Lifecycle Story
│   ├── layout/                       # Global shell (Header, MobileMenu, Footer, PageContainer)
│   ├── legal/                        # Reusable legal document layout primitives
│   ├── seo/                          # Structured Data JSON-LD components (Root, App, FAQ, Breadcrumbs)
│   └── ui/                           # Atoms (Button, Badge, Container, SectionHeading)
│
├── data/
│   ├── download.js                   # Single source of truth for APK config & screenshots catalog
│   ├── faq.js                        # Verified 11-question structured FAQ repository
│   ├── features.js                   # Structured feature data (7 Farmer, 4 Buyer modules)
│   └── navigation.js                 # Global navigation links & footer directory
│
├── docs/
│   ├── FINAL_QA.md                   # End-to-end quality assurance & deployment report
│   ├── FINAL_SEO_AUDIT.md            # Page-by-page SEO verification matrix
│   ├── SEO.md                        # Technical SEO manual, Search Console & IndexNow setup
│   └── SEO_KEYWORD_MAP.md            # Intent-to-page keyword mapping matrix
│
├── public/
│   ├── brand/
│   │   └── agrivision-logo.png       # Official AgriVision brand emblem
│   ├── downloads/
│   │   ├── README.md                 # Placement instructions for agrivision.apk
│   │   └── agrivision.apk            # [Target location for production Android APK]
│   ├── images/                       # High-resolution agricultural photography
│   └── screenshots/
│       └── README.md                 # Filename mapping for 11 application screen captures
│
├── eslint.config.mjs                 # ESLint 9 flat configuration
├── jsconfig.json                     # Path alias configuration (@/* -> root)
├── next.config.mjs                   # Next.js production build configuration
├── package.json                      # Project dependencies and build scripts
├── postcss.config.mjs                # PostCSS configuration for Tailwind CSS v4
└── README.md                         # Project documentation
```

---

## APK Distribution Workflow

AgriVision is distributed directly as an official standalone Android APK package.

* **Target File Location**: `public/downloads/agrivision.apk`
* **Canonical Public URL**: `/downloads/agrivision.apk`
* **Configuration Store**: `data/download.js` (`APK_CONFIG.downloadPath`)

### How Download Works:
1. Place your signed, production Android APK build in `public/downloads/agrivision.apk`.
2. All download buttons across the website automatically reference `APK_CONFIG.downloadPath` with direct file download attributes.
3. The `/download` page provides desktop-to-mobile scanning via an SVG QR code pointing to `https://<domain>/download`.
4. Users are guided through a verified 5-step Android package installer walkthrough.

> **Note**: If `public/downloads/agrivision.apk` is not yet placed in the repository, download buttons point to the canonical path and will serve the file as soon as it is deployed.

---

## Static Assets Directory Guide

* **`public/brand/`**: Contains the official brand logo (`agrivision-logo.png`).
* **`public/images/`**: High-resolution, optimized agricultural editorial photography:
  * `hero_field.jpg` (Rural Indian agricultural landscape)
  * `farmer_crop.jpg` (Indian farmer with harvest crop)
  * `mandi_market.jpg` (APMC wholesale mandi trade scene)
  * `crop_disease.jpg` (Macro plant leaf agronomy)
  * `harvest_produce.jpg` (Fresh produce in rustic harvest baskets)
  * `weather_sky.jpg` (Agricultural sky and crop field)
* **`public/screenshots/`**: Directory reserved for authentic Android application screenshots (see [public/screenshots/README.md](public/screenshots/README.md) for expected filenames).
* **`public/downloads/`**: Directory for the official Android APK binary.

---

## Local Development

### 1. Prerequisites
* [Node.js](https://nodejs.org/) `18.18.0` or higher
* `npm` package manager

### 2. Installation
Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd agrivision
npm install
```

### 3. Environment Configuration
Create a `.env.local` file in the project root:

```env
# Production domain URL (used for canonical URLs, sitemaps, and Open Graph metadata)
NEXT_PUBLIC_SITE_URL=https://agrivision.in

# Optional Search Engine Verification Tags
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=your_google_verification_code
NEXT_PUBLIC_BING_SITE_VERIFICATION=your_bing_verification_code
NEXT_PUBLIC_YANDEX_SITE_VERIFICATION=your_yandex_verification_code
```

### 4. Running the Development Server
Start the local Next.js development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available NPM Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Next.js development server with Turbopack on `http://localhost:3000`. |
| `npm run build` | Compiles an optimized, static production build (`.next`). |
| `npm run start` | Launches the Next.js production server for testing built assets locally. |
| `npm run lint` | Executes ESLint 9 across all JS and JSX files in the workspace. |

---

## Search Engine Optimization (SEO) & Structured Data

The website is built with a comprehensive technical SEO foundation:

* **Strict Canonical URLs**: Every page specifies its canonical URL using `NEXT_PUBLIC_SITE_URL`.
* **Unique Titles & Meta Descriptions**: Custom metadata crafted per page avoiding duplicate titles or keyword stuffing.
* **Structured Data (JSON-LD)**:
  * `Organization` & `WebSite` schema on root.
  * `SoftwareApplication` schema for the Android APK.
  * `FAQPage` schema on `/faq` with all 11 verified Q&A pairs.
  * `BreadcrumbList` schema on all subpages.
* **Automated Sitemaps**: Dynamic XML sitemap at `/sitemap.xml`.
* **Automated Robots Directives**: Dynamic `/robots.txt` granting crawling access to public routes.
* **Social Previews**: Open Graph and Twitter Card (`summary_large_image`) metadata.

See [docs/SEO.md](docs/SEO.md) and [docs/SEO_KEYWORD_MAP.md](docs/SEO_KEYWORD_MAP.md) for full SEO documentation.

---

## Production Deployment

This project can be deployed to any hosting platform supporting Next.js (Vercel, Netlify, Cloudflare Pages, AWS Amplify, or a Node.js VPS/Docker container).

### Deployment Checklist

* [ ] Set `NEXT_PUBLIC_SITE_URL` to your production domain (e.g. `https://agrivision.in`).
* [ ] Place final signed APK build at `public/downloads/agrivision.apk`.
* [ ] (Optional) Place real Android screen captures in `public/screenshots/`.
* [ ] Run `npm run lint` to confirm 0 errors.
* [ ] Run `npm run build` to verify static page generation.
* [ ] Deploy project to hosting provider.
* [ ] Verify `/sitemap.xml` and `/robots.txt` load with production URLs.
* [ ] Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and submit sitemap to Google Search Console.
* [ ] Set `NEXT_PUBLIC_BING_SITE_VERIFICATION` and submit sitemap to Bing Webmaster Tools.

---

## Development Guidelines

1. **JavaScript & App Router**: Keep code purely in modern JavaScript ES6+ / JSX using Next.js App Router conventions.
2. **Server Components by Default**: Write React Server Components by default. Use `"use client"` strictly when DOM interaction, client state, or event listeners are required.
3. **Data-Driven Architecture**: Store repetitive structured data (navigation, features, FAQs, download metadata) in `data/` instead of hardcoding within components.
4. **Focused Components**: Keep individual files small, modular, and maintainable. Avoid oversized monolithic components.
5. **Brand & Design Fidelity**: Preserve the established agricultural editorial palette and typography. Do not introduce generic SaaS gradients or unverified claims.

---

## Contributing

1. Create a feature branch: `git checkout -b feature/your-improvement`
2. Make focused, well-documented changes.
3. Validate code quality: `npm run lint`
4. Validate production compilation: `npm run build`
5. Test responsive layout across mobile (`360px`) and desktop (`1440px`).
6. Commit changes and submit a pull request.

---

## Important Notes

* **Android Application Separation**: This repository contains the source code for the public website. The AgriVision Android application source code is maintained separately.
* **Accurate Representation**: All copy, features, and workflows on this website strictly reflect the verified capabilities of the AgriVision Android application.

---

## License

License information has not yet been specified.
