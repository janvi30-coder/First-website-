# USBG Composite Solutions — Multi-Page Corporate Website

Production-grade, responsive, SEO-engineered corporate website for **USBG Composite Solutions** (`www.usbgcomposite.com`), headquartered in Bhiwandi, Mumbai (Maharashtra), India.

## Stack Choice
Built inside the pre-provisioned workspace using **React 19 + Vite 8 + TypeScript + Tailwind CSS v4** with:
- Structured data files under `src/data/` so every service, industry, city office, project, and blog article renders from a single template.
- Clean hyphenated History API routes (`/services/[slug]/`, `/industries/[slug]/`, `/locations/[city]/`, `/resources/[slug]/`, etc.).
- Dynamic `<head>` metadata manager (`src/utils/seo.ts`) injecting unique `<title>`, `<meta name="description">`, canonical URLs, `hreflang="en-IN"`, Open Graph/Twitter cards, and JSON-LD schemas (`Organization`, `LocalBusiness`, `Service`, `BreadcrumbList`, `FAQPage`, `Article`).
- Pre-generated `public/sitemap.xml`, `public/robots.txt`, `public/manifest.webmanifest`, and `public/favicon.svg`.

---

## Folder Structure
```text
public/
  favicon.svg
  manifest.webmanifest
  robots.txt
  sitemap.xml
src/
  assets/images/         # Generated industrial photography
  components/            # Header (mega-menu), Footer, Logo, QuoteForm, CookieBanner, FloatingActions
  data/
    company.ts           # Verified company facts, NAP, GSTIN/PAN, verification-flagged standards
    services.ts          # 22 services grouped A-D (15 detailed + 7 restrained short pages)
    industries.ts        # 16 industries served
    locations.ts         # 14 Corporate Offices with unique city-specific copy
    projects.ts          # Portfolio templates with [ADD: ...] placeholders
    resources.ts         # 6 original technical engineering guides
  pages/                 # Dedicated page views & templates
  utils/
    router.tsx           # Clean URL router + scroll reveal hook
    seo.ts               # Dynamic meta & JSON-LD schema injector
  App.tsx
  index.css
  main.tsx
```

---

## How to Edit Content
1. **Company details / phones / GSTIN / PAN**: Edit `src/data/company.ts`. Changes propagate automatically to Header, Footer, Contact, About, and JSON-LD schemas.
2. **Add or edit a service**: Add an object inside `SERVICES` in `src/data/services.ts`, and append its URL to `public/sitemap.xml`. Set `hasDetailedProfile: true` only when verified specifications/process steps exist.
3. **Add real project case studies**: Replace entries in `src/data/projects.ts` with client-approved summaries and photography.
4. **Add a city office**: Append a `CityLocation` object in `src/data/locations.ts`, add its city slug to `COMPANY.officeCities` in `src/data/company.ts`, and append the URL to `public/sitemap.xml`.
5. **Logo replacement**: Replace the inline SVG placeholder inside `src/components/Logo.tsx` with the official USBG vector logo file from the brochure once supplied.

---

## Environment Variables (`.env`)
Copy `.env.example` to `.env` for production deployment:
- `VITE_SITE_URL` — `https://www.usbgcomposite.com`
- `VITE_QUOTE_FORM_ENDPOINT` — Backend or form handler URL accepting multipart `FormData` (including optional PDF/DWG attachments up to 10MB).
- `VITE_RECAPTCHA_SITE_KEY` — Google reCAPTCHA v3 site key (wire inside `src/components/QuoteForm.tsx`).
- `VITE_GA_MEASUREMENT_ID` — Google Analytics 4 measurement ID (comment placeholder in `index.html`, activate only after DPDP consent).
- `VITE_GSC_VERIFICATION` — Google Search Console meta tag token (uncomment in `index.html`).

---

## Deployment
Run `npm run build` to output static files to `dist/`.
- **Vercel / Netlify**: Set build command `npm run build`, output directory `dist`. Configure SPA rewrite (`/* -> /index.html` with HTTP 200) so clean inner URLs work on direct load/refresh.
- **cPanel / Apache**: Upload contents of `dist/` to `public_html/` and add an `.htaccess` fallback rule routing unknown non-file paths to `/index.html`.
- **SEO Tip**: For maximum crawlability of route-specific server-rendered HTML, consider prerendering routes at build time or using an Edge/Node middleware that injects route `<title>`/`<meta>` tags.

---

## SEO & Google Business Profile Setup
1. **Google Search Console**: Verify domain ownership for `https://www.usbgcomposite.com/`, submit `https://www.usbgcomposite.com/sitemap.xml`.
2. **Bing Webmaster Tools**: Import property from Google Search Console and verify sitemap ingestion.
3. **Google Business Profile (GBP)**:
   - Create a listing for **USBG Composite Solutions** using the exact Head Office NAP: `502, A-Wing, 5th Floor, Sairaj Height Building, Temghar Pipeline, Kalyan Road, Bhiwandi, Mumbai – 421302 (Maharashtra)`, Phone `+91 87921 03292`.
   - Confirm exact map pin latitude/longitude (currently approximate in `src/data/company.ts`).
   - Add service categories, real site photos, and operating hours before publishing.

---

## `[ADD]` Placeholders & Claims Flagged for Verification

### `[ADD]` Placeholders to Populate Before Launch
- Official vector logo file replacing SVG placeholder in `src/components/Logo.tsx`.
- Social profile URLs (`COMPANY.socialLinks` in `src/data/company.ts`).
- Confirmed street addresses & PIN codes for the 13 non-HQ Corporate Offices in `src/data/locations.ts` (Pune, Surat, Vadodara, Bharuch, Jamnagar, Jaipur, Udaipur, Chittorgarh, Indore, Bhopal, Angul, Visakhapatnam, Chennai).
- Exact verified geo coordinates (`latitude`/`longitude`) for Bhiwandi Head Office in `src/data/company.ts`.
- Real, client-approved project photos, client names/sectors, scopes, and outcomes in `src/data/projects.ts`.
- Quote submission backend endpoint (`VITE_QUOTE_FORM_ENDPOINT`) and reCAPTCHA v3 keys (`VITE_RECAPTCHA_SITE_KEY`).
- GA4 and Search Console tokens in `index.html`.

### Claims & Standards Subject to Verification
Every item below is explicitly labeled **"Subject to verification"** on `/certifications/` and inside `src/data/company.ts`:
- `ISO 9001:2015` (confirm active certificate number & scope)
- `ASTM D2996`, `ASTM D3517`, `ASTM D3262`
- `AWWA C950`
- `"International standards"` brochure phrase
- Performance claims such as `"designed for long service life"` or `"zero preventable incidents"` are framed as design/target language rather than unconditional guarantees.

---

## Pre-Launch QA Checklist
- [ ] All internal links, Services mega-menu links, and footer links resolve cleanly (no broken routes).
- [ ] Quote form validates Name, Phone, Email, PDF/DWG file type & 10MB limit, DPDP consent, and honeypot trap.
- [ ] All `tel:`, `mailto:`, and WhatsApp click-to-chat links open properly on mobile & desktop.
- [ ] Verify layout with zero horizontal scrolling at 360px, 390px, 768px, 1024px, 1366px, 1440px, and 1920px.
- [ ] Confirm Lighthouse targets on mobile/desktop (Performance 90+, Accessibility 95+, Best Practices 95+, SEO 100).
- [ ] Validate JSON-LD blocks (`Organization`, `LocalBusiness`, `Service`, `BreadcrumbList`, `FAQPage`, `Article`) in Google Rich Results Test.
- [ ] Confirm custom 404 page renders on unknown routes and returns appropriate status handling.
- [ ] Confirm all `[ADD]` placeholders and `Certifications` verification notes have been reviewed and signed off by management.
