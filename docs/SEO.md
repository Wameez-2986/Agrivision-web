# AgriVision — Complete Technical SEO Architecture & Deployment Manual

## 1. Overview & Brand Entity
AgriVision is an official agricultural marketplace and farmer support platform. This document specifies the complete technical, on-page, and architectural SEO foundation configured for the website.

- **Canonical Brand Name**: `AgriVision`
- **Official Positioning**: `AgriVision | Agricultural Marketplace & Farmer Support App`
- **Target Audience**: Indian agricultural cultivators, farmgate producers, wholesale buyers, retailers, and food processing institutions.

---

## 2. Technical Architecture & Next.js Metadata

### Canonical URL Strategy
All canonical URLs are generated dynamically using `metadataBase` configured with `process.env.NEXT_PUBLIC_SITE_URL` (falling back to `https://agrivision.in`).
- Clean, lowercase URLs without trailing slashes.
- Every route provides its own relative `alternates: { canonical: "/path" }`.

### Global Metadata & Open Graph
Configured centrally in `app/layout.js`:
- Dynamic title templating: `%s | AgriVision` with default `AgriVision | Agricultural Marketplace & Farmer Support App`.
- Standard meta descriptions explaining dual dashboards (Farmer and Buyer), live mandi feeds, disease diagnostics, weather advisories, and subsidies.
- Open Graph tags (`og:site_name`, `og:title`, `og:description`, `og:url`, `og:type`, `og:image`).
- Twitter/X Cards (`summary_large_image`).
- Search Engine verification headers for Google Search Console, Bing Webmaster Tools, and Yandex.

---

## 3. Dynamic XML Sitemap & Robots.txt Directives

### Sitemap (`app/sitemap.js` -> `/sitemap.xml`)
- Automatically generates XML sitemap including all 9 canonical indexable routes with proper priority and frequency attributes.
- Endpoint: `https://agrivision.in/sitemap.xml`

### Robots Directives (`app/robots.js` -> `/robots.txt`)
- Allows full indexing access to all public pages for all web crawlers (`User-agent: *`).
- Explicitly points to the dynamic XML sitemap endpoint:
  ```text
  User-agent: *
  Allow: /

  Sitemap: https://agrivision.in/sitemap.xml
  ```

---

## 4. Structured Data (JSON-LD) Schemas

Implemented using lightweight, server-rendered components under `components/seo/`:

1. **`Organization` Schema (`components/seo/RootSchema.js`)**:
   - Declares AgriVision entity, official logo asset, description, and canonical URL.
2. **`WebSite` Schema (`components/seo/RootSchema.js`)**:
   - Represents the official website entity and publisher relationships.
3. **`SoftwareApplication` Schema (`components/seo/SoftwareAppSchema.js`)**:
   - Declares the official Android application package:
     - `applicationCategory`: `BusinessApplication`
     - `applicationSubCategory`: `Agriculture & Marketplace`
     - `operatingSystem`: `Android 8.0 and above`
     - `downloadUrl`: `https://agrivision.in/downloads/agrivision.apk`
     - `offers`: `0 INR` (Free download)
4. **`FAQPage` Schema (`components/seo/FAQSchema.js`)**:
   - Dynamically outputs structured `Question` and `Answer` pairs for all 11 verified FAQ items on `/faq`.
5. **`BreadcrumbList` Schema (`components/seo/BreadcrumbSchema.js`)**:
   - Declares hierarchical breadcrumbs on subpages (`/about`, `/features`, `/how-it-works`, `/download`, `/faq`, `/contact`, `/privacy`, `/terms`).

---

## 5. Search Console & Bing Webmaster Verification Setup

### Google Search Console
1. Open [Google Search Console](https://search.google.com/search-console).
2. Select **URL prefix** and enter `https://agrivision.in` (or your production URL).
3. Select **HTML tag** verification method.
4. Copy the `content` code (e.g. `xyz123abc`).
5. Add it to your production deployment environment variables:
   ```env
   NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=xyz123abc
   ```
6. Rebuild or redeploy the application.
7. Click **Verify** in Google Search Console.
8. Submit `https://agrivision.in/sitemap.xml` under Sitemaps.

### Bing Webmaster Tools
1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters).
2. Choose **HTML Meta Tag** verification or import from Search Console.
3. Set the verification code in your environment variables:
   ```env
   NEXT_PUBLIC_BING_SITE_VERIFICATION=msvalidate_code_here
   ```
4. Click **Verify** and submit `https://agrivision.in/sitemap.xml`.

---

## 6. IndexNow Discovery Configuration

IndexNow enables immediate discovery of new or updated pages on Bing and Yandex without waiting for periodic crawls.

### Setup Instructions
1. Generate an IndexNow API key (UUID string or 32-character hexadecimal key, e.g. `agrivision-indexnow-key-2026`).
2. Create a file in `public/` matching the key name: `public/<key>.txt` containing only the key text.
3. Submit URLs via HTTP POST to `https://api.indexnow.org/IndexNow`:
   ```json
   {
     "host": "agrivision.in",
     "key": "<your-indexnow-key>",
     "keyLocation": "https://agrivision.in/<your-indexnow-key>.txt",
     "urlList": [
       "https://agrivision.in/",
       "https://agrivision.in/about",
       "https://agrivision.in/features",
       "https://agrivision.in/how-it-works",
       "https://agrivision.in/download",
       "https://agrivision.in/faq",
       "https://agrivision.in/contact"
     ]
   }
   ```

---

## 7. Production Environment Variables Checklist

Set these variables in your hosting dashboard (Vercel, Netlify, Cloudflare, or Linux VPS):

| Variable Name | Example Value | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://agrivision.in` | Production domain root (used for canonicals & sitemap) |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | `abcdef123456` | Google Search Console HTML verification tag |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | `987654fedcba` | Bing Webmaster Tools HTML verification tag |
| `NEXT_PUBLIC_YANDEX_SITE_VERIFICATION` | `yandex_code` | Yandex Webmaster HTML verification tag |

---

## 8. Post-Deployment SEO Checklist

1. [ ] **Verify HTTP Status**: Confirm all 9 routes return HTTP 200 with clean HTML.
2. [ ] **Test Sitemap**: Open `/sitemap.xml` in browser to confirm valid XML and production domain.
3. [ ] **Test Robots**: Open `/robots.txt` to confirm allowed paths and sitemap link.
4. [ ] **Inspect Rich Results**: Test `/faq` and `/download` with [Google Rich Results Test](https://search.google.com/test/rich-results) to validate `FAQPage` and `SoftwareApplication` JSON-LD schemas.
5. [ ] **Test Social Previews**: Check `https://www.opengraph.xyz/` to verify Twitter card and Open Graph rendering.
6. [ ] **Submit to Search Console**: Submit sitemap to Google and Bing.
