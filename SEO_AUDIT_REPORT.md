# Comprehensive Technical SEO Audit Report
**Target Project:** VCJ Jewellers (Vimal Chhaganlal Jewellers), Jaunpur, Uttar Pradesh  
**Framework:** Next.js (App Router)  
**Audit Date:** November 2026  
**Auditor:** Technical SEO Agent  

---

## Executive Summary Table

| Item # | Audit Checklist Item | Status | Priority | Core Finding Summary |
| :---: | :--- | :---: | :---: | :--- |
| **1** | **Canonical URLs** | **PARTIAL** | **HIGH** | `metadataBase` & `www->non-www` redirect are set, but root layout canonical (`'/'`) propagates to all pages missing explicit canonicals, causing `/products`, `/about`, `/contact`, `/gallery`, `/offers/*` to canonicalize to the homepage. |
| **2** | **Google Search Console (GSC)** | **MISSING** | **HIGH** | `app/layout.tsx:135` has raw placeholder token `'PASTE_GSC_CODE_HERE'`. |
| **3** | **Sitemap & Robots.txt** | **PARTIAL** | **MEDIUM** | `app/robots.ts` and `app/sitemap.ts` exist, but `/blog` and blog posts are omitted from sitemap; sitemap includes query-parameter URLs instead of clean URLs. |
| **4** | **Schema (JSON-LD)** | **PARTIAL** | **HIGH** | No fake reviews/ratings found (good). However, homepage has 3 duplicate/conflicting `JewelryStore` schemas, contact page schema has incorrect hours (9am-10pm), and global schema lacks `geo`. |
| **5** | **NAP Consistency** | **PARTIAL** | **HIGH** | Severe brand name misspelling: `"Vimal Changal Jewellers"` used in `/review`, `/admin/reply`, and review templates. Address varies between "Sadbhawana Pul Mod" and "Sadbhavna Bridge Mod". |
| **6** | **Page Metadata & Headings** | **PARTIAL** | **HIGH** | Home page has 0 static `<h1>` tags (only dynamic slide heading in client carousel); `/gold-rate-jaunpur` title >60 chars; descriptions on 3 pages exceed 155 chars; "Best" claim in layout title and rate-booking description. |
| **7** | **Test Data & Placeholders** | **PARTIAL** | **HIGH** | `http://localhost:5000/api` hardcoded in 4 service files and `.env`; mock image URLs (`placeholder-blog.jpg`, `store.jpg`); unlinked mock blog data file (`data/blog.ts`). |
| **8** | **Images Optimization & Alt** | **PARTIAL** | **MEDIUM** | Native `<img>` tags in `Logo.tsx` lack width/height; local showcase images are non-WebP JPGs; product thumbnail gallery has `alt="null"`; Firebase bucket is named `sanwariya-sweets.firebasestorage.app`. |
| **9** | **Missing Target Landing Pages** | **PARTIAL** | **HIGH** | Only `/jewellery-shop-near-me-jaunpur` exists as a page. `/gold-rate-today-jaunpur`, `/hallmark-huid-guide`, `/wedding-jewellery-jaunpur`, `/one-gram-gold-jewellery-jaunpur` are completely missing. |
| **10** | **Internal Links & Orphan Pages** | **PARTIAL** | **HIGH** | Footer has three 404 links (`/privacy`, `/terms`, `/sitemap`); `/blog` is completely orphaned (0 links from header/footer/home); `/jewellery-shop-near-me-jaunpur` missing from header and footer. |
| **11** | **Performance & Script Loading** | **PARTIAL** | **MEDIUM** | 9 JSON-LD schema blocks use blocking `strategy="beforeInteractive"`; `HeroCarousel` and `Header` are large client components with full layout bundle cost. |
| **12** | **Maps & Primary CTAs** | **PARTIAL** | **MEDIUM** | Near-me page has all 3 (Map embed, Call Now, WhatsApp). Homepage lacks Google Map iframe embed. |

---

## Detailed Audit Findings by Item

---

### 1. Canonical URLs
* **Status:** **PARTIAL**
* **Proof & Analysis:**
  - **metadataBase:** Set to `https://vcjjewellers.com` in [`vcj-jewellers/app/layout.tsx#L92`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/layout.tsx#L92).
  - **Root Layout Canonical Leak:** [`vcj-jewellers/app/layout.tsx#L98-L100`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/layout.tsx#L98-L100) declares:
    ```ts
    alternates: {
      canonical: '/',
    }
    ```
    In Next.js App Router, metadata inherits down the segment tree. Every route that fails to define its own `alternates.canonical` automatically inherits `canonical: '/'`.
  - **Pages Missing Self-Canonicals (Inheriting Homepage Canonical):**
    - `/products` ([`vcj-jewellers/app/products/page.tsx#L8-L11`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/products/page.tsx#L8-L11))
    - `/about` ([`vcj-jewellers/app/about/page.tsx#L10-L13`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/about/page.tsx#L10-L13))
    - `/contact` ([`vcj-jewellers/app/contact/page.tsx#L10-L13`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/contact/page.tsx#L10-L13))
    - `/gallery` ([`vcj-jewellers/app/gallery/page.tsx#L11-L14`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/gallery/page.tsx#L11-L14))
    - `/offers/emi-scheme` ([`vcj-jewellers/app/offers/emi-scheme/page.tsx#L7-L10`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/offers/emi-scheme/page.tsx#L7-L10))
    - `/offers/rate-booking` ([`vcj-jewellers/app/offers/rate-booking/page.tsx#L9-L12`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/offers/rate-booking/page.tsx#L9-L12))
    - `/blog` ([`vcj-jewellers/app/blog/page.tsx#L9-L12`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/blog/page.tsx#L9-L12))
    - `/blog/[slug]` ([`vcj-jewellers/app/blog/[slug]/page.tsx#L20-L29`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/blog/[slug]/page.tsx#L20-L29))
  - **Is `/products` canonical correct?** **NO**. Because `app/products/page.tsx` lacks `alternates.canonical`, it inherits `https://vcjjewellers.com/` as its canonical tag. Search engines will treat `/products` as a duplicate of the homepage.
  - **Redirect www -> non-www:** **DONE**. Verified in [`vcj-jewellers/next.config.ts#L59-L73`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/next.config.ts#L59-L73) via permanent host redirect to `https://vcjjewellers.com/:path*`.
  - **Pages with Correct Canonicals:**
    - `/jewellery-shop-near-me-jaunpur` ([`page.tsx#L50`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/jewellery-shop-near-me-jaunpur/page.tsx#L50)) -> `https://vcjjewellers.com/jewellery-shop-near-me-jaunpur`
    - `/dhanteras-diwali-jewellery-jaunpur` ([`page.tsx#L48`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/dhanteras-diwali-jewellery-jaunpur/page.tsx#L48)) -> `https://vcjjewellers.com/dhanteras-diwali-jewellery-jaunpur`
    - `/gold-rate-jaunpur` ([`page.tsx#L790`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/gold-rate-jaunpur/page.tsx#L790)) -> `https://vcjjewellers.com/gold-rate-jaunpur`
    - `/products/[slug]` ([`page.tsx#L35`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/products/[slug]/page.tsx#L35)) -> `https://vcjjewellers.com/products/${slug}`
* **One-Line Fix Suggestion:** Remove `alternates: { canonical: '/' }` from `app/layout.tsx` and add unique, self-referencing canonicals to `app/products/page.tsx`, `app/about/page.tsx`, `app/contact/page.tsx`, `app/gallery/page.tsx`, `app/offers/*`, and `app/blog/*`.

---

### 2. Google Search Console (GSC)
* **Status:** **MISSING**
* **Proof & Analysis:**
  - Located in [`vcj-jewellers/app/layout.tsx#L134-L136`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/layout.tsx#L134-L136):
    ```ts
    verification: {
      google: 'PASTE_GSC_CODE_HERE',
    },
    ```
  - The token is a placeholder dummy string, not a real Google Search Console verification token.
* **One-Line Fix Suggestion:** Replace `'PASTE_GSC_CODE_HERE'` in `app/layout.tsx#L135` with the actual Google Site Verification string from Google Search Console.

---

### 3. Sitemap & Robots.txt
* **Status:** **PARTIAL**
* **Proof & Analysis:**
  - **Robots:** [`vcj-jewellers/app/robots.ts#L1-L15`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/robots.ts#L1-L15) exists, allows `/`, disallows `['/api/', '/_next/', '/admin/']`, and points to `https://vcjjewellers.com/sitemap.xml`.
  - **Sitemap File:** [`vcj-jewellers/app/sitemap.ts#L1-L38`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/sitemap.ts#L1-L38) exists.
  - **URLs Included in Sitemap:**
    1. `https://vcjjewellers.com/` (priority 1.0, daily)
    2. `https://vcjjewellers.com/jewellery-shop-near-me-jaunpur` (priority 0.9, weekly)
    3. `https://vcjjewellers.com/dhanteras-diwali-jewellery-jaunpur` (priority 0.9, daily)
    4. `https://vcjjewellers.com/gold-rate-jaunpur` (priority 0.9, daily)
    5. `https://vcjjewellers.com/products` (priority 0.8, weekly)
    6. `https://vcjjewellers.com/products?category=gold` (priority 0.8, weekly)
    7. `https://vcjjewellers.com/products?category=bridal` (priority 0.8, weekly)
    8. `https://vcjjewellers.com/products?category=diamond` (priority 0.7, weekly)
    9. `https://vcjjewellers.com/products?category=silver` (priority 0.7, weekly)
    10. `https://vcjjewellers.com/offers/rate-booking` (priority 0.7, weekly)
    11. `https://vcjjewellers.com/offers/emi-scheme` (priority 0.6, monthly)
    12. `https://vcjjewellers.com/about` (priority 0.5, monthly)
    13. `https://vcjjewellers.com/contact` (priority 0.5, monthly)
    14. `https://vcjjewellers.com/gallery` (priority 0.4, monthly)
    15. Dynamic products: `https://vcjjewellers.com/products/${product.slug}` (priority 0.6, weekly)
  - **Routes Missing from Sitemap:**
    - `/blog` (the blog journal index) is missing.
    - Dynamic blog articles (`https://vcjjewellers.com/blog/${post.slug}`) are missing.
    - Rewrite category routes (`/gold-jewellery-jaunpur`, `/bridal-jewellery-jaunpur`, `/diamond-jewellery-jaunpur`, `/silver-jewellery-jaunpur`, `/gold-bangles-jaunpur`, `/gold-rings-jaunpur`, `/earrings-collection-jaunpur`, `/mangalsutra-collection-jaunpur`) are missing.
  - **SEO Issue:** Including URLs with query parameters (`?category=gold`) in XML sitemaps is poor practice and leads to GSC indexing errors.
* **One-Line Fix Suggestion:** Add `/blog` and dynamic blog articles to `app/sitemap.ts`, remove query-parameter URLs, and replace them with clean category paths.

---

### 4. Schema (JSON-LD)
* **Status:** **PARTIAL**
* **Proof & Analysis:**
  - **Existing Schema Types:**
    - `JewelryStore` ([`LocalBusinessSchema.tsx#L6`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/components/LocalBusinessSchema.tsx#L6), [`lib/schema.ts#L6`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/lib/schema.ts#L6), [`contact/page.tsx#L18`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/contact/page.tsx#L18), [`jewellery-shop-near-me-jaunpur/page.tsx#L93`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/jewellery-shop-near-me-jaunpur/page.tsx#L93), [`dhanteras-diwali-jewellery-jaunpur/page.tsx#L129`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/dhanteras-diwali-jewellery-jaunpur/page.tsx#L129), [`TrustLegacySection.tsx#L7`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/components/home/TrustLegacySection.tsx#L7))
    - `Organization` ([`lib/schema.ts#L60`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/lib/schema.ts#L60), [`jewellery-shop-near-me-jaunpur/page.tsx#L148`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/jewellery-shop-near-me-jaunpur/page.tsx#L148))
    - `FAQPage` ([`gold-rate-jaunpur/page.tsx#L844`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/gold-rate-jaunpur/page.tsx#L844), [`jewellery-shop-near-me-jaunpur/page.tsx#L200`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/jewellery-shop-near-me-jaunpur/page.tsx#L200), [`dhanteras-diwali-jewellery-jaunpur/page.tsx#L211`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/dhanteras-diwali-jewellery-jaunpur/page.tsx#L211), [`TrustLegacySection.tsx#L61`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/components/home/TrustLegacySection.tsx#L61))
    - `Product`, `Offer`, `Brand`, `BreadcrumbList` ([`products/[slug]/page.tsx#L109-L130`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/products/[slug]/page.tsx#L109-L130))
    - `WebPage` ([`gold-rate-jaunpur/page.tsx#L864`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/gold-rate-jaunpur/page.tsx#L864), [`jewellery-shop-near-me-jaunpur/page.tsx#L186`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/jewellery-shop-near-me-jaunpur/page.tsx#L186))
    - `BlogPosting`, `Person` ([`blog/[slug]/page.tsx#L51-L56`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/blog/[slug]/page.tsx#L51-L56))
  - **Triplicate Schema on Homepage:**
    1. [`vcj-jewellers/app/layout.tsx#L174`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/layout.tsx#L174) renders `<LocalBusinessSchema />`.
    2. [`vcj-jewellers/app/page.tsx#L25`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/page.tsx#L25) renders `<JsonLd data={businessSchema} />`.
    3. [`vcj-jewellers/components/home/TrustLegacySection.tsx#L146`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/components/home/TrustLegacySection.tsx#L146) renders another `jewelryStoreSchema`.
    This generates 3 redundant, non-identical `JewelryStore` declarations on the homepage.
  - **Field Checks:**
    - `name`: Matches verified brand.
    - `telephone`: `+916390901876` matches E.164 format.
    - `address`: `Sadbhawana Pul Mod, Olandganj, Kachahari Road, Nakhas, Jaunpur, Uttar Pradesh 222002, IN`.
    - `geo`: Present in `lib/schema.ts:24` (`lat: 25.7478, lon: 82.6867`), but **MISSING** from `components/LocalBusinessSchema.tsx:3-33`.
    - `openingHours`: In `components/LocalBusinessSchema.tsx:18-31` and `lib/schema.ts:28-48`, it is `Mo-Sa 10:00-21:00, Su 11:00-19:00`. BUT in [`app/contact/page.tsx#L34-L41`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/contact/page.tsx#L34-L41) it incorrectly claims `Monday-Sunday 09:00-22:00` (contradicting actual hours).
    - `sameAs`: Missing from `LocalBusinessSchema.tsx` and `contact/page.tsx`. In `lib/schema.ts:50`, Facebook URL is placeholder `"https://facebook.com"`.
  - **AggregateRating / Review Check:** **DONE** (0 instances of fake rating/review schema detected across the entire site).
* **One-Line Fix Suggestion:** Consolidate `JewelryStore` schema to a single canonical implementation in `lib/schema.ts`, fix contact page hours to 10:00-21:00 / 11:00-19:00, add `geo` coordinates to all instances, and remove duplicate injections from `layout.tsx` and `TrustLegacySection.tsx`.

---

### 5. NAP Consistency
* **Status:** **PARTIAL**
* **Proof & Analysis:**
  - **Phone Number Check:**
    - Standard display: `+91 63909 01876` ([`data/business.ts#L15`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/data/business.ts#L15), [`Header.tsx#L66`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/components/layout/Header.tsx#L66), [`Footer.tsx#L74`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/components/layout/Footer.tsx#L74)).
    - Standard dial link: `tel:+916390901876` ([`data/business.ts#L14`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/data/business.ts#L14)).
    - **Inconsistent Variant:** [`vcj-jewellers/app/contact/page.tsx#L12`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/contact/page.tsx#L12) meta description uses raw unformatted `"6390901876"`.
  - **Address Consistency Check:**
    - Target: `Sadbhavna Bridge Mod, Kachahari Road, Nakhas, Olandganj, Jaunpur`.
    - Variant 1 (Schema & DB): `"Sadbhawana Pul Mod, Olandganj, Kachahari Road, Nakhas"` ([`data/business.ts#L7`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/data/business.ts#L7)).
    - Variant 2 (About & Blog): `"Sadbhavna Bridge Mod, Nakhas, Jaunpur"` ([`app/about/page.tsx#L44`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/about/page.tsx#L44), [`data/blog.ts#L25`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/data/blog.ts#L25)).
    - Variant 3 (Root layout description): `"near Sadbhavna Bridge, Nakhas Jaunpur"` ([`app/layout.tsx#L97`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/layout.tsx#L97)).
    - Variant 4 (Footer layout bug): [`components/layout/Footer.tsx#L70`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/components/layout/Footer.tsx#L70) outputs `{BUSINESS_INFO.address.streetAddress}, {BUSINESS_INFO.address.addressLocality}, Jaunpur` which renders as `"Nakhas, Jaunpur, Jaunpur"` (repeating Jaunpur twice).
  - **Business Name Check (CRITICAL DEFECT):**
    - Correct Brand Name: `VCJ Jewellers` / `Vimal Chhaganlal Jewellers`.
    - **Defect Found:** The name `"Vimal Changal Jewellers"` is used in:
      - [`vcj-jewellers/app/review/page.tsx#L5`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/review/page.tsx#L5) (Title: `"Share Your Experience | Vimal Changal Jewellers Jaunpur"`)
      - [`vcj-jewellers/app/review/page.tsx#L7`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/review/page.tsx#L7) (Description)
      - [`vcj-jewellers/app/admin/reply/page.tsx#L6`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/admin/reply/page.tsx#L6) (Description)
      - [`vcj-jewellers/lib/reviewTemplates.ts#L1, L30, L33, L47, L106, L123`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/lib/reviewTemplates.ts#L1) (6 occurrences in customer review prompts)
* **One-Line Fix Suggestion:** Replace all occurrences of `"Vimal Changal Jewellers"` with `"Vimal Chhaganlal Jewellers"` and remove the duplicate `", Jaunpur"` text in `Footer.tsx#L70`.

---

### 6. Page Metadata & Headings Table

| Route | Title | Len | Description | Len | H1 Text | H1 Count | Flags & Violations |
| :--- | :--- | :---: | :--- | :---: | :--- | :---: | :--- |
| **`/`** | VCJ Jewellers – Best Jewellery Shop in Jaunpur Since 1960 | 57 | VCJ Jewellers (Vimal Chhaganlal Jewellers) – Trusted jewellery shop in Jaunpur since 1960. Premium Gold, Silver, Diamond & Bridal Jewellery. Visit our showroom near Sadbhavna Bridge, Nakhas Jaunpur. | 198 | *Dynamic slide title inside client HeroCarousel* | **0** | **Desc > 155 chars (198)**; **0 static H1 tags in SSR HTML**; "Best" claim in title |
| **`/about`** | About Us - 4 Generations of Trust \| VCJ Jewellers | 49 | Learn about Vimal Chhaganlal Jewellers (VCJ), a 65-year-old family legacy in Jaunpur offering pure gold, silver, and diamond jewellery. | 135 | A Legacy of Trust and Timeless Elegance | 1 | No canonical |
| **`/admin/reply`** | Owner Reply Assistant \| VCJ Jewellers Jaunpur | 45 | AI helper for Vimal Changal Jewellers to craft warm, professional Google review replies. | 88 | VCJ Owner Assistant | 1 | Brand misspelling ("Changal"); `noindex` |
| **`/blog`** | Jewellery Tips & Trends Blog \| VCJ Jewellers Jaunpur | 52 | Read the latest trends in jewellery, care tips, and exclusive offers from VCJ Jewellers Jaunpur. | 96 | The VCJ Journal | 1 | Orphan page; no canonical |
| **`/blog/[slug]`** | `${post.title} \| VCJ Blog` | ~25 | `${post.excerpt}` | ~100 | `{post.title}` | 1 | No canonical; placeholder image in schema |
| **`/contact`** | Contact VCJ Jewellers \| Jaunpur | 31 | Visit Vimal Chhaganlal Jewellers in Nakhas, Jaunpur. Call us at 6390901876 for pure gold jewellery enquiries. | 109 | Contact Us | 1 | No canonical; raw phone format in meta |
| **`/dhanteras-diwali-jewellery-jaunpur`** | Dhanteras & Diwali Jewellery in Jaunpur \| VCJ Jewellers | 55 | Celebrate Dhanteras and Diwali in Jaunpur with VCJ Jewellers. Explore festive jewellery collections, making charge offers, live gold rate, and showroom timings at Nakhas. | 170 | Dhanteras & Diwali Jewellery in Jaunpur \| VCJ Jewellers | 1 | **Desc > 155 chars (170)** |
| **`/gallery`** | Gallery & Client Stories \| VCJ Jewellers | 40 | Experience our masterpieces as seen on Instagram and read the heartfelt stories from our cherished patrons. | 107 | Gallery & Stories | 1 | No canonical |
| **`/gold-rate-jaunpur`** | Gold Rate Today in Jaunpur – Live 22kt & 24kt Price \| VCJ Jewellers | 67 | Check today's gold rate in Jaunpur. Live 22 carat & 24 carat gold price per gram and per tola updated daily by VCJ Jewellers – Jaunpur's trusted jeweller since 1960. | 165 | Gold Rate Today in Jaunpur – {currentDate} | 1 | **Title > 60 chars (67)**; **Desc > 155 chars (165)** |
| **`/jewellery-shop-near-me-jaunpur`** | Jewellery Shop in Jaunpur \| VCJ Jewellers Since 1960 | 52 | Visit VCJ Jewellers in Jaunpur for gold, diamond and silver jewellery, bridal collections and more. Explore our showroom and get directions. | 140 | Jewellery Shop in Jaunpur | 1 | None (Compliant) |
| **`/offers/emi-scheme`** | 10+2 Gold Jewellery EMI Scheme \| VCJ Jewellers | 46 | Plan your jewellery purchase smartly. Pay for 10 months and get 100% benefit on 11th and 12th month installments. | 113 | 10 + 2 EMI Scheme | 1 | No canonical |
| **`/offers/rate-booking`** | Gold Rate Booking Offer \| Lock Today's Rate \| VCJ Jewellers | 59 | Book gold at today's rate and stay protected from price hikes. If rate goes down, you pay the lower rate. Best gold purchase plan in Jaunpur. | 141 | Book Gold at Today's Rate Shop Later | 1 | No canonical; "Best" claim in description |
| **`/products`** | Jewellery Collection \| VCJ Jewellers | 36 | Browse our exclusive collection of Gold, Diamond, and Silver jewellery including necklaces, rings, bangles and more. | 116 | Handcrafted Radiance | 1 | **Missing canonical (canonicalizes to `/`)**; generic H1 |
| **`/products/[slug]`** | `${product.name} \| VCJ Jewellers Jaunpur` | ~40 | `Buy ${product.name} at VCJ Jewellers. Premium ${product.material} jewellery available at our Nakhas, Jaunpur showroom.` | ~120 | `{product.name}` | 1 | None (Compliant) |
| **`/review`** | Share Your Experience \| Vimal Changal Jewellers Jaunpur | 55 | Write and share your authentic Google review for Vimal Changal Jewellers, Jaunpur. Get quick review suggestions in Hinglish, Hindi, or English. | 143 | Share Your Experience | 1 | Brand misspelling ("Changal"); `noindex` |

* **One-Line Fix Suggestion:** Shorten titles/descriptions on `/`, `/gold-rate-jaunpur`, and `/dhanteras-diwali-jewellery-jaunpur`, add a static semantic `<h1>` to `app/page.tsx`, and remove all unverified "Best" claims.

---

### 7. Test Data & Placeholders
* **Status:** **PARTIAL**
* **Proof & Analysis:**
  - **Localhost API fallback URLs:**
    - [`vcj-jewellers/services/http.service.ts#L4`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/services/http.service.ts#L4): `baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"`
    - [`vcj-jewellers/services/product.service.ts#L1`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/services/product.service.ts#L1): `const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"`
    - [`vcj-jewellers/services/reel.service.ts#L3`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/services/reel.service.ts#L3): `const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"`
    - [`vcj-jewellers/services/testimonial.service.ts#L1`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/services/testimonial.service.ts#L1): `const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"`
    - [`vcj-jewellers/.env#L1`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/.env#L1): `NEXT_PUBLIC_API_URL=http://localhost:5000/api`
    - [`vcj-jewellers/.env.example#L10`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/.env.example#L10): `NEXT_PUBLIC_API_URL=http://localhost:5000/api`
  - **Mock / Placeholder Images:**
    - [`app/blog/[slug]/page.tsx#L53`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/blog/[slug]/page.tsx#L53): `"image": "https://vcjjewellers.com/placeholder-blog.jpg", // Mock`
    - [`app/contact/page.tsx#L20`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/contact/page.tsx#L20): `"image": "https://vcjjewellers.com/store.jpg"`
    - [`components/products/ProductCard.tsx#L12`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/components/products/ProductCard.tsx#L12): `'/images/placeholder-jewellery.jpg'`
    - [`app/gallery/page.tsx#L155`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/gallery/page.tsx#L155) & [`components/home/HomeTestimonialSection.tsx#L57`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/components/home/HomeTestimonialSection.tsx#L57): Fallback Unsplash avatar URL.
  - **Dummy Social & Auth Placeholders:**
    - [`data/business.ts#L22`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/data/business.ts#L22): `facebook: "https://facebook.com"`
    - [`app/layout.tsx#L135`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/layout.tsx#L135): `google: 'PASTE_GSC_CODE_HERE'`
  - **Dead Mock Blog File:**
    - [`vcj-jewellers/data/blog.ts#L13-L72`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/data/blog.ts#L13-L72) contains 3 hardcoded sample posts dated January 2025 that are completely ignored because `services/blog.service.ts` calls the backend API instead.
* **One-Line Fix Suggestion:** Update `.env` with the production backend API URL, replace placeholder image URLs with live hosted assets, and connect or delete `data/blog.ts`.

---

### 8. Images Optimization & Alt
* **Status:** **PARTIAL**
* **Proof & Analysis:**
  - **Native `<img>` Tags (Missing Width/Height):**
    - [`vcj-jewellers/components/logo/Logo.tsx#L262, L272, L302`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/components/logo/Logo.tsx#L262): Emits un-dimensioned `<img>` tags for `/images/logo.png`, triggering layout shifts (CLS).
  - **Missing Alt Text:**
    - [`vcj-jewellers/app/products/[slug]/page.tsx#L219`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/products/[slug]/page.tsx#L219): Secondary image thumbnails render `<Image ... alt="null" />`.
  - **Generic Alt Text:**
    - [`app/about/page.tsx#L49, L73, L97, L121`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/about/page.tsx#L49): Alt texts are `"Traditional craft"`, `"Timeless Gold"`, `"Retail Showroom"`, `"Modern Brand"`.
    - [`components/layout/HeroCarousel.tsx#L323`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/components/layout/HeroCarousel.tsx#L323): Uses `slides[current].subtitle` as alt.
  - **Non-WebP Legacy Formats:**
    - Local static assets in `/public/images/` are `.jpg` and `.png`: `/images/jwellry CDN 1.jpg`, `/images/jwellry CDN2.jpg`, `/images/jwellry cdn 3.jpg`, `/images/logo.png`, `/images/store-front.jpg`.
  - **Firebase Bucket URL Audit:**
    - Configured in [`vcj-jewellers/next.config.ts#L14`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/next.config.ts#L14): `hostname: 'firebasestorage.googleapis.com'`.
    - Identified bucket name in [`vcj-admin-main/.env#L5`](file:///c:/Users/moazz/Desktop/vcj/vcj-admin-main/.env#L5): **`sanwariya-sweets.firebasestorage.app`**. This is a third-party bucket name leftover from another client project.
* **One-Line Fix Suggestion:** Convert `Logo.tsx` to Next.js `<Image>`, convert static JPGs to WebP, populate descriptive alt text on product thumbnails, and migrate the Firebase storage bucket to a dedicated VCJ Jewellers project.

---

### 9. Missing Target Landing Pages
* **Status:** **PARTIAL**
* **Proof & Analysis:**
  1. `/jewellery-shop-near-me-jaunpur`: **EXISTS** ([`app/jewellery-shop-near-me-jaunpur/page.tsx`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/jewellery-shop-near-me-jaunpur/page.tsx)).
  2. `/gold-rate-today-jaunpur`: **MISSING**. Only `/gold-rate-jaunpur` exists. There is no route or 301 redirect for this high-intent query.
  3. `/hallmark-huid-guide`: **MISSING**. No guide or educational route exists.
  4. `/wedding-jewellery-jaunpur`: **MISSING**. Only `/bridal-jewellery-jaunpur` is configured as a rewrite to `/products?occasion=Bridal`.
  5. `/one-gram-gold-jewellery-jaunpur`: **MISSING**. No route exists.
  6. `/diamond-jewellery-jaunpur`: **PARTIAL**. No dedicated page exists; configured as an internal rewrite to `/products?material=Diamond` in [`next.config.ts#L34-L37`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/next.config.ts#L34-L37).
  7. `/silver-jewellery-jaunpur`: **PARTIAL**. No dedicated page exists; configured as an internal rewrite to `/products?material=Silver` in [`next.config.ts#L54-L57`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/next.config.ts#L54-L57).
* **One-Line Fix Suggestion:** Add a permanent redirect from `/gold-rate-today-jaunpur` to `/gold-rate-jaunpur` in `next.config.ts`, and create dedicated content landing pages for `/wedding-jewellery-jaunpur` and `/hallmark-huid-guide`.

---

### 10. Internal Links & Orphan Pages
* **Status:** **PARTIAL**
* **Proof & Analysis:**
  - **Header Links ([`components/layout/Header.tsx#L33-L51`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/components/layout/Header.tsx#L33-L51)):**
    - Desktop: `/gold-jewellery-jaunpur`, `/bridal-jewellery-jaunpur`, `/diamond-jewellery-jaunpur`, `/gold-rate-jaunpur`, `/gallery`, `/about`.
    - Mobile: Same as desktop plus `/` and `/contact`.
  - **Footer Links ([`components/layout/Footer.tsx#L33-L61, L89-L91`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/components/layout/Footer.tsx#L33)):**
    - Working: `/products`, `/offers/rate-booking`, `/offers/emi-scheme`, `/gallery`, `/about`, `/gold-rate-jaunpur`, category query filters.
    - **Dead Links (404s):** Lines 89-91 link to `/privacy`, `/terms`, and `/sitemap`. None of these pages exist in the `app/` directory, generating hard 404 errors for users and search bots.
  - **Homepage Links ([`app/page.tsx`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/page.tsx)):**
    - Links to `/offers/rate-booking`, `/offers/emi-scheme`, `/jewellery-shop-near-me-jaunpur`, `/contact`, `/dhanteras-diwali-jewellery-jaunpur`, `/gold-rate-jaunpur`, `/gallery`, `/products`.
  - **Orphan Pages (0 links from Header, Footer, or Homepage):**
    - **`/blog`** (and `/blog/[slug]`): The blog section has zero incoming links anywhere in the global navigation or homepage.
    - **`/review`**: Customer review generation flow is not linked in header or footer.
    - **`/admin/reply`**: Internal owner assistant (should be disallowed in `robots.ts`).
* **One-Line Fix Suggestion:** Remove or create the 3 broken footer links (`/privacy`, `/terms`, `/sitemap`), and add `/blog` and `/jewellery-shop-near-me-jaunpur` to the main navigation and footer.

---

### 11. Performance & Script Loading
* **Status:** **PARTIAL**
* **Proof & Analysis:**
  - **Image Component Usage:** Next.js `<Image>` is used in product and gallery components, but native un-dimensioned `<img>` tags remain in `Logo.tsx`.
  - **Blocking Script Execution:**
    - In [`app/jewellery-shop-near-me-jaunpur/page.tsx#L350-L379`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/jewellery-shop-near-me-jaunpur/page.tsx#L350-L379), 5 `<Script>` tags use `strategy="beforeInteractive"` for JSON-LD.
    - In [`app/dhanteras-diwali-jewellery-jaunpur/page.tsx#L225-L245`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/dhanteras-diwali-jewellery-jaunpur/page.tsx#L225-L245), 4 `<Script>` tags use `strategy="beforeInteractive"` for JSON-LD.
    - `beforeInteractive` forces Next.js to inject and execute scripts before page hydration, directly degrading Time to Interactive (TTI) and Total Blocking Time (TBT).
    - In [`app/products/[slug]/page.tsx#L158`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/products/[slug]/page.tsx#L158), `strategy="lazyOnload"` delays product schema execution until after the browser is idle.
  - **Client Component Overhead:**
    - [`components/layout/HeroCarousel.tsx#L210`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/components/layout/HeroCarousel.tsx#L210) is a 427-line `'use client'` component pulling in the entire `framer-motion` runtime.
    - [`components/layout/Header.tsx#L1`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/components/layout/Header.tsx#L1) is a 14 KB client component containing full navigation markup, mobile menus, and modals.
* **One-Line Fix Suggestion:** Replace all `<Script strategy="beforeInteractive">` on JSON-LD with standard `<script type="application/ld+json">`, and extract mobile menu / modals from `Header.tsx` into separate client islands.

---

### 12. Maps & Primary CTAs
* **Status:** **PARTIAL**
* **Proof & Analysis:**
  - **Homepage ([`app/page.tsx`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/page.tsx)):**
    - Google Map embed (iframe): **MISSING**. No iframe map embed exists on `/`. The showroom section only provides a link to Nakhas.
    - Call Now: **PRESENT** via `app/page.tsx:181` and [`FloatingButtons.tsx:28`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/components/home/FloatingButtons.tsx#L28).
    - WhatsApp: **PRESENT** via [`FloatingButtons.tsx:42`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/components/home/FloatingButtons.tsx#L42).
  - **Near-Me Page ([`app/jewellery-shop-near-me-jaunpur/page.tsx`](file:///c:/Users/moazz/Desktop/vcj/vcj-jewellers/app/jewellery-shop-near-me-jaunpur/page.tsx)):**
    - Google Map embed (iframe): **PRESENT** (Lines 716-727 embed verified Nakhas coordinates).
    - Call Now: **PRESENT** (Lines 412, 704, 786).
    - WhatsApp: **PRESENT** (Lines 415, 707, 791).
* **One-Line Fix Suggestion:** Add the verified Google Maps iframe embed to the flagship showroom section of `app/page.tsx`.

---

## Prioritised Action & Fix List

### Phase 1: Critical SEO Fixes (Immediate - High Impact)
1. **Fix Canonical Propagation:**
   - Remove `alternates: { canonical: '/' }` from `app/layout.tsx`.
   - Add explicit self-referencing `alternates: { canonical: 'https://vcjjewellers.com/products' }` to `app/products/page.tsx` and all remaining child routes (`/about`, `/contact`, `/gallery`, `/offers/*`, `/blog`).
2. **Correct Brand Misspelling:**
   - Replace `"Vimal Changal Jewellers"` with `"Vimal Chhaganlal Jewellers"` in `app/review/page.tsx`, `app/admin/reply/page.tsx`, and `lib/reviewTemplates.ts`.
3. **Verify Google Search Console:**
   - Replace placeholder `'PASTE_GSC_CODE_HERE'` in `app/layout.tsx#L135` with the live GSC verification token.
4. **Fix Broken 404 Links in Footer:**
   - Create or remove dead links for `/privacy`, `/terms`, and `/sitemap` in `components/layout/Footer.tsx#L89-L91`.
5. **Un-orphan the Blog:**
   - Add `/blog` to `Header.tsx` and `Footer.tsx` navigation so Google can crawl and index VCJ articles.

### Phase 2: Schema & Structured Data Optimization (Next Sprint)
6. **Eliminate Duplicate Homepage Schemas:**
   - Keep a single, unified `JewelryStore` and `Organization` schema in `app/page.tsx` via `lib/schema.ts`; remove redundant instances from `layout.tsx` and `TrustLegacySection.tsx`.
7. **Fix Opening Hours & Geo in Schema:**
   - Correct `app/contact/page.tsx#L34-L41` from `09:00-22:00` to `Mo-Sa 10:00-21:00, Su 11:00-19:00`.
   - Add `geo` coordinates (`25.7478, 82.6867`) to `components/LocalBusinessSchema.tsx`.
8. **Fix Performance on Schema Scripts:**
   - Replace all `<Script strategy="beforeInteractive">` tags rendering JSON-LD with standard `<script type="application/ld+json">`.

### Phase 3: Content, Headings & Media Optimization (Ongoing)
9. **Homepage Semantic Heading:**
   - Add a static semantic `<h1>VCJ Jewellers – Jewellery Showroom in Jaunpur</h1>` to `app/page.tsx` (can be visually styled or placed in Hero) to eliminate reliance on client carousel rotation.
10. **Meta Title & Description Trimming:**
    - Shorten `/gold-rate-jaunpur` title to `Gold Rate Today in Jaunpur – Live 22k & 24k Price | VCJ` (58 chars).
    - Trim descriptions on `/` (to 150 chars), `/gold-rate-jaunpur` (to 150 chars), and `/dhanteras-diwali-jewellery-jaunpur` (to 150 chars).
    - Remove unverified "Best" claims from layout title and `/offers/rate-booking` description.
11. **Image Dimensions & Format Upgrades:**
    - Replace un-dimensioned `<img>` tags in `Logo.tsx` with `<Image width={40} height={40} ... />`.
    - Fix `alt="null"` on product gallery thumbnails in `app/products/[slug]/page.tsx#L219`.
    - Re-point Firebase bucket from `sanwariya-sweets` to a dedicated VCJ bucket.
12. **High-Intent Query Redirects:**
    - Add a 301 permanent redirect in `next.config.ts` from `/gold-rate-today-jaunpur` to `/gold-rate-jaunpur`.
    - Embed Google Maps iframe in the homepage showroom section.

