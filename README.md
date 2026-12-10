# Orbis Mercator: website

The B2B export website for **Orbis Mercator International Import and Export Private Limited**.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS and Framer Motion.

---

## 1. Run it locally

Requirements: **Node.js 18.18+** (Node 20 or 22 recommended).

```bash
npm install
cp .env.example .env.local   # then fill in the values (optional for local testing)
npm run dev                  # http://localhost:3000
```

Other commands:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # TypeScript check only
```

The site works without any environment variables. Without `RESEND_API_KEY`, quote requests are still validated, saved to `.data/rfq-submissions.jsonl` and logged in the terminal, but no email is sent.

---

## 2. Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com) click **Add New → Project** and import the repo. The defaults (Next.js, `npm run build`) are correct.
3. Under **Settings → Environment Variables**, add:

   | Variable | Value |
   |---|---|
   | `NEXT_PUBLIC_SITE_URL` | `https://www.yourdomain.com` (no trailing slash) |
   | `RESEND_API_KEY` | API key from [resend.com](https://resend.com) |
   | `RFQ_FROM_EMAIL` | e.g. `Orbis Mercator <quotes@yourdomain.com>` (domain must be verified in Resend) |
   | `RFQ_TO_EMAIL` | Inbox that receives quote requests (default: vpimportexportpvtltd@gmail.com) |
   | `NEXT_PUBLIC_GA_ID` | Optional Google Analytics ID (`G-XXXXXXX`). Leave empty for no analytics. |

4. Deploy, then add your domain under **Settings → Domains**.
5. In Resend, verify your domain (add the DNS records it shows) so emails don't go to spam.

**Saved submissions on Vercel:** Vercel's disk is temporary, so emails are the permanent record. For a database, edit `saveRFQ()` in `lib/storage.ts` (see the comment there; the record shape is already DB-ready).

---

## 3. How to add or edit a product

All products live in **`data/products.ts`**.

**Edit a product:** find it by `name` and change any field. Save. Done.

**Add a product:** copy an existing block inside `products: [...]`, paste it, and change:

```ts
{
  slug: "turmeric",                 // unique, lowercase, hyphens → URL /products/turmeric
  name: "Turmeric",
  category: "spices",               // rice | spices | fruits | vegetables | agro
  descriptor: "Salem and Erode finger", // one short line under the name
  description: "Two or three sentences for the product page.",
  images: [images.turmeric],        // first image is the main photo
  featured: false,                  // true = shows under "Popular" on the home page
  specsConfirmed: false,            // set true once the client has checked the specs
  specs: {
    varieties: "...",
    origin: "...",
    season: "...",
    packaging: "...",
    moq: "...",
    shelfLife: "...",
    port: "...",
    shipping: ["Sea (dry container)"], // and/or "Sea (reefer)", "Air freight"
  },
},
```

The products page, filters, product page, related products, sitemap and SEO data update automatically.

**Add the photo:** put the file in `public/images/products/` (e.g. `turmeric.jpg`, ideally 1600 × 1200 px, under 400 KB) and add a line to `data/images.ts`:

```ts
turmeric: "/images/products/turmeric.jpg",
```

**Add a category:** add it to `categories` in `data/products.ts` and to the `CategoryId` type above it.

---

## 4. Other things you can edit

| What | Where |
|---|---|
| Phone, email, address, hours, WhatsApp number | `data/site.ts` |
| Certifications / registrations | `data/site.ts` → `certifications` |
| All photos | `data/images.ts` (swap URLs for `/images/...` paths) |
| Colours and fonts | `tailwind.config.ts` (`navy`, `accent` orange, `ivory`, `mist`, `charcoal`), `app/layout.tsx` |
| Logo files | `public/images/brand/` (light = white text for dark backgrounds, dark = navy text) |
| Export process steps | `data/content.ts` |
| Page text | `app/<page>/page.tsx` |
| Buttons and shared labels (for translation) | `lib/i18n/dictionaries/en.ts` |
| Email wording | `lib/email.ts` |

**Placeholder tags:** anything unverified shows a small dashed **TO CONFIRM** tag. When every placeholder below is done, set `showPlaceholderTags: false` in `data/site.ts`. For certificates, set each one's `status` to `"verified"` and add its `number` and `file`.

---

## 5. Placeholders the client must replace before launch

### Photos (currently Unsplash stock)
- [ ] Home hero: own farm, packhouse or produce photo (`images.hero`, 2400 px wide)
- [ ] 5 category photos (`catRice`, `catSpices`, `catFruits`, `catVegetables`, `catAgro`)
- [ ] Product photos for all 30 products, ideally 2–3 each (`data/images.ts`)
- [ ] Quality page: real **packing house** photo (Packing section) and **warehouse** photo (Documentation section). Currently marked on the page.
- [ ] Quality page: sourcing, grading, freshness, logistics, traceability photos
- [ ] About page: story collage photos, farmer network photo
- [ ] Leadership photos: **Prithivi Raj K** and **Vinodh K** (square, 600 × 600 px)
- [ ] Open Graph share image (optional): add `app/opengraph-image.jpg` (1200 × 630) and delete `app/opengraph-image.tsx`

### Logo
- [x] Client logo added (header, footer, favicon, share image). Files are in `public/images/brand/`.
- [ ] Optional: get the logo as an **SVG** from the designer for perfectly sharp edges. Swap the imports in `components/Logo.tsx`.

### Certificates & registrations (`data/site.ts`)
- [ ] APEDA RCMC: number + scanned copy
- [ ] FSSAI licence: number + scanned copy
- [ ] IEC: number + copy
- [ ] GST: number + copy
- [ ] ISO: confirm whether held, which standard, certifying body. **Remove it if not held.**
- [ ] Spices Board CRES: number + copy (needed for exporting cardamom / pepper). Remove if not held.
- Put PDFs/images in `public/downloads/` and set each certificate's `file`, `number` and `status: "verified"`.

### Product specifications (`data/products.ts`)
- [ ] Every spec field for all 30 products: varieties/grades, origin regions, season, packaging, MOQ, shelf life, port of loading, shipping mode. All are realistic placeholders; ports are marked "[to confirm]".
- [ ] Which products are actually traded today. Remove any that aren't.
- [ ] Which 4–8 products should be "featured" on the home page
- [ ] More spices if offered (structure is ready)
- [ ] Agro Products (wheat, maize, chickpeas, toor dal, green gram, millets, jaggery, sesame): confirm which are actually traded. Wheat exports depend on current Indian export policy.

### Company facts
- [ ] Year founded (About page)
- [ ] Number of partner farmers and sourcing districts (home page impact strip, shown as `[X]`)
- [ ] Business hours (`data/site.ts`)
- [ ] Confirm leadership bios (taken from the old site)
- [ ] Confirm roadmap dates and job numbers (taken from the old site)

### Files & accounts
- [ ] Company Profile / Product Catalogue PDF → replace `public/downloads/orbis-mercator-company-profile.pdf`
- [ ] Domain name → `NEXT_PUBLIC_SITE_URL`
- [ ] Resend account + verified sending domain → `RESEND_API_KEY`, `RFQ_FROM_EMAIL`
- [ ] Optional: a business email on the company domain (e.g. export@…) to replace the Gmail address
- [ ] Optional: LinkedIn / Instagram links (`data/site.ts → social`)
- [ ] Optional: Google Analytics ID (add a cookie consent banner first if targeting EU/UK buyers)

---

## 6. Project structure

```
app/
  layout.tsx              Root layout: fonts, header, footer, WhatsApp button, Organization JSON-LD
  page.tsx                Home
  products/page.tsx       Product list (filters + search)
  products/[slug]/        Product detail (specs, gallery, Product JSON-LD)
  quality/  about/  certifications/  contact/
  api/rfq/route.ts        Quote request API (Zod validation, save, emails, rate limit, honeypot)
  sitemap.ts  robots.ts  opengraph-image.tsx  not-found.tsx  loading.tsx  error.tsx
components/               Header, Footer, ProductCard, SectionHeading, RFQForm, QuoteBasket,
                          TrustBar, Timeline, HomeProducts, ProductGallery, CTABanner, …
data/                     products.ts, site.ts, images.ts, content.ts  ← edit content here
lib/                      rfq-schema.ts (Zod), email.ts, storage.ts, i18n/, utils.ts
public/images/            Real photos go here (folders ready)
public/downloads/         Catalogue PDF and certificate copies
```

## 7. Notes

- **Quote basket:** buyers add products from any page; the list is stored in the browser (`localStorage`) and pre-fills step 2 of the quote form. Product pages also link to `/contact?product=<slug>`.
- **Cookie-free:** fonts are self-hosted (no Google Fonts request), the Google Map loads only when clicked, and analytics loads only if `NEXT_PUBLIC_GA_ID` is set.
- **Arabic / RTL later:** see `lib/i18n/config.ts`. `<html dir>` is already driven by locale.
- **Accessibility:** skip link, visible focus rings, labelled form fields with inline errors, reduced-motion support, alt text on all content images.
- **Spam protection:** hidden honeypot field + basic per-IP rate limit. For heavy spam, add Cloudflare Turnstile.
