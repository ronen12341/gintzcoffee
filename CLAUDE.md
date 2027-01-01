# קפה גינץ / Gintz Coffee — Project Reference

## Overview

A modern, RTL Hebrew B2B website for **קפה גינץ (Gintz Coffee)** — coffee machines and beans for businesses. Originally set out to combine two businesses (gintz.co.il and the branded-paper-cups site gilcups.com) into one site, but cups were later split back out: `/cups` on this site is now a permanent redirect to gilcups.com (a separate codebase/repo), which handles cups on its own.

The site has a working cart/checkout/order flow (no database — orders are not persisted, only emailed). `LeadForm` (used on 11 pages — homepage, `/contact`, `/lp`, and every `/business-solutions/*` page) validates client-side and then really does submit: `POST /api/contact` emails the lead via Resend, same as the order flow. Order flow: `/beans` etc. → add to cart (`src/lib/cart.tsx`, persisted to `localStorage`) → `/cart` → `/checkout` → `POST /api/order` (emails the order via Resend, optional WhatsApp via CallMeBot) → if all items are priced, `POST /api/sumit-payment` creates a Sumit hosted-payment session and redirects there → Sumit redirects back to `/order/success`. Unpriced ("quote") items skip payment and go straight to `/order/success` as a lead.

---

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| Next.js | 14.2.5 | App Router, SSR/SSG |
| TypeScript | ^5 | Type safety |
| Tailwind CSS | ^3.4 | Styling |
| lucide-react | ^0.400 | Icons |
| clsx + tailwind-merge | latest | Class merging utility (`cn()`) |

---

## Brand

- **Phone:** 03-9600550
- **WhatsApp:** 972-3-9600550
- **Email:** sales@gintz.co.il
- **Address:** רחוב הירקון 39, בני ברק, קומה 3

### Colors (`tailwind.config.ts`)

| Token | Hex | Use |
|-------|-----|-----|
| `brown` | `#3B1F0A` | Navbar, hero, footer |
| `brown-dark` | `#2A1506` | Deeper backgrounds |
| `brown-light` | `#5C3015` | Hover states |
| `gold` | `#C8922A` | Primary accent |
| `cream` | `#F5F0E8` | Page background |
| `cream-dark` | `#EDE5D5` | Alternate sections |

### Fonts (`next/font/google`)

| Class | Font | Use |
|-------|------|-----|
| `font-heebo` | Heebo | Hebrew body/headings (default) |
| `font-playfair` | Playfair Display | English display |
| `font-montserrat` | Montserrat | English labels/tracking |

---

## Directory Structure

```
src/
├── app/
│   ├── layout.tsx          Root layout — dir="rtl", lang="he", fonts, GA4/Google Ads tag, Meta Pixel, CartProvider
│   ├── globals.css         Tailwind directives + base RTL styles
│   ├── page.tsx            Homepage (/)
│   ├── machines/page.tsx   Coffee machines (/machines)
│   ├── beans/page.tsx      Coffee beans (/beans), beans/[id]/page.tsx product detail
│   ├── cups/page.tsx       Permanent redirect to gilcups.com — cups are no longer sold on this site
│   ├── bargains/page.tsx   Used machines (/bargains)
│   ├── contact/page.tsx    Contact page (/contact)
│   ├── cart/page.tsx       Cart view — reads CartContext
│   ├── checkout/page.tsx   Checkout form + Sumit online-payment kickoff (client component)
│   ├── order/success/      Order confirmation page — fires Meta Pixel "Purchase" event
│   └── api/
│       ├── order/route.ts         Emails the order (Resend) + optional WhatsApp (CallMeBot)
│       └── sumit-payment/route.ts Creates a Sumit hosted-payment redirect session
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      Sticky navbar — "use client" (mobile menu + usePathname active link)
│   │   └── Footer.tsx      Footer — server component
│   ├── ui/
│   │   ├── ImagePlaceholder.tsx   Gray placeholder with camera icon — server component
│   │   └── WhatsAppButton.tsx     Fixed bottom-left WhatsApp CTA — client component
│   ├── LeadForm.tsx        Lead capture form — "use client", validates name+phone, POSTs /api/contact
│   ├── AddToCartButton.tsx Adds a priced product (machine/cup/used) to the cart
│   ├── BeanPurchase.tsx    Weight + grind selector for beans, adds a cart line
│   └── ProductCard.tsx     Product card (image/placeholder, features, CTA link) — server component
│
├── data/
│   └── products.ts         All static product data
│
└── lib/
    ├── cart.tsx             CartProvider/useCart — localStorage-persisted cart state
    ├── gtag.ts              GA4 / Google Ads measurement IDs
    └── utils.ts             cn() utility

public/
└── images/                 Product images go here (see Image Conventions)

## Required environment variables

| Var | Used by | Purpose |
|-----|---------|---------|
| `RESEND_API_KEY` | `api/order` | Sends the order-notification email |
| `SUMIT_API_KEY` | `api/sumit-payment` | Sumit billing API credential — without it, online payment falls back to a generic (non-itemized) Sumit payment link |
| `SUMIT_COMPANY_ID` | `api/sumit-payment` | Defaults to `1947861983` if unset |
| `CALLMEBOT_PHONE` / `CALLMEBOT_APIKEY` | `api/order` | Optional WhatsApp order notification — silently skipped if unset |

Order emails currently go only to `ronen@aspagil.com` (Resend free-tier restriction to the verified sender address).
```

---

## Pages

| Route | Key sections |
|-------|-------------|
| `/` | Hero, Services (3 cards), Why Us (4 points), Featured Products, Cups Highlight, Lead Form |
| `/machines` | Hero, Product grid (5 machines), Info strip, Lead Form |
| `/beans` | Hero, Bean cards with origin/roast badges, Process steps, Lead Form |
| `/cups` | Permanent redirect to gilcups.com (query string forwarded, e.g. gclid) |
| `/bargains` | Hero, Used machines grid (3), Info strip, Lead Form |
| `/contact` | Contact cards (phone/WA/email/address/hours), Google Maps embed, Lead Form |

---

## Key Components

### `<ImagePlaceholder>`
```tsx
<ImagePlaceholder label="הוסף תמונה" width={400} height={300} />
```
Gray `#D1D5DB` box, dashed border, camera icon. Aspect ratio via `paddingBottom`.

### `<LeadForm>`
```tsx
<LeadForm title="כותרת" className="" />
```
Fields: שם מלא*, טלפון*, אימייל, סוג עסק, הודעה. Client-side validation only.

### `<ProductCard>`
```tsx
<ProductCard
  name="שם"
  description="תיאור"
  priceRange="₪1,000–₪2,000"
  features={["feature"]}
  image="/images/product.jpg"  // optional, falls back to ImagePlaceholder
  badge="מציאון"               // optional
  ctaHref="#contact"
/>
```

---

## Image Conventions

Pre-existing images are in `/publicimages/` at the project root — **they must be moved to `/public/images/`** to be served by Next.js.

Known images:
```
publicimages/Melitta_Solo_Silver.png   → coffee machine
publicimages/X8.jpg                    → coffee machine (Jura X8)
publicimages/91361.jpg                 → product image
publicimages/91371.jpg                 → product image
publicimages/5782-Two-Coffees.png      → cups/coffee
publicimages/5788-Coffee-Beans (1).png → coffee beans
publicimages/5774-Coffee.png           → coffee
publicimages/clip_image002.JPG         → unknown
publicimages/clip_image004.JPG         → unknown
publicimages/clip_image0222.JPG        → unknown
```

After moving to `public/images/`, update the `image` field in `src/data/products.ts`:
```ts
{ id: "jura-e8", image: "/images/X8.jpg", ... }
```

---

## RTL Notes

- `dir="rtl"` on `<html>` governs the whole site.
- Phone numbers/emails always get `dir="ltr"` inline.
- Use `start`/`end` Tailwind utilities (`ps-`, `pe-`, `ms-`, `me-`) for directional spacing.

---

## Running Locally

```bash
npm install
npm run dev
# → http://localhost:3000
```

---

## TODO

- [ ] Move images from `/publicimages/` → `/public/images/`
- [ ] Map images to products in `src/data/products.ts`
- [x] Wire forms to real backend — cart/checkout/order flow is live (Resend email + Sumit payment); `LeadForm` posts to `/api/contact` (Resend email) too
- [x] Embed real Google Maps iframe on `/contact`
- [x] Add Open Graph metadata — set in `src/app/layout.tsx`
- [ ] Add more used machines to `/bargains`

---

## Supplier sync rules (standing, set by the owner)

**NO PHILIPS — EVER (owner, Jan 1 2027):** "תסיר את כל מכונות הקפה של פליפס מהאתר שלי. אל תעלה אותן אף פעם יותר". All Philips machines were removed (EP1200, EP2220, EP2334 LatteGo). Never add a Philips product, brand filter, brand page, link or mention again, and never add one to `supplier-map.json`. Old `/machines/kedma-philips-*` URLs 301 to `/machines/automatic` (next.config.mjs).

Weekly GitHub Action (`.github/workflows/supplier-sync.yml`, Sundays ~09:00 Israel) runs `scripts/supplier-sync.py` over every product in `scripts/supplier-map.json`:

| Supplier | Products | Site price | Out of stock |
|----------|----------|------------|--------------|
| JURA Israel (jura.co.il) | all JURA machines | supplier price − 200 ₪ | `hidden: true` |
| Kedma Coffee (espresso-center.co.il) | Gaggia, La Pavoni, Melitta, La Marzocco… (no De'Longhi, no Philips) | supplier price − 50 ₪ | `hidden: true` |
| ~~Coffeeman~~ | (no longer used) | | |
| **De'Longhi — PDF price list** ("מחירון מכונות קפה חנויות מתמחות 2026") | **all De'Longhi machines + grinders** | consumer price (מחיר) from the PDF − 49 ₪; dealer price (מחיר סוחר) is never shown | manual — NOT synced |

**De'Longhi (set Dec 1 2026, supersedes the Coffeeman rule):** all De'Longhi products on the site come from the PDF price list the owner supplies — description and image taken from the PDF, site price = consumer price − 49 ₪. They are NOT in `supplier-map.json`, so the weekly sync never touches them. To update De'Longhi, the owner sends a new PDF. Images live in `public/images/products/delonghi-*.webp`. Warranty text on every De'Longhi product: "אחריות יבואן רשמי ברימאג" (Brimag; no period specified by the owner). A new machine must be added to `supplier-map.json` to be synced. Machines shown from the JURA importer carry the importer warranty text.


**מבצע תחילת שנה De'Longhi (Brimag), 1.1.27–31.1.27:** replaced the year-end promo on Dec 31 2026 (owner approved) on ALL De'Longhi automatic machines + La Specialista series (31 products) — NOT Dedica (EC885/EC890; EC950 — see below), NOT EC260, NOT grinders. Benefits: double duvet worth 299 ש"ח (Brimag ships it with the order), 3 years warranty (1 + 2 extension, only after registering with Brimag within 2 days of purchase; otherwise 1 year). No GOLF&CO voucher, glasses or milk jug any more. In site text never use the ₪ glyph (it renders as a box); use ש"ח. Marker: feature line and longDescription block that start with "מבצע תחילת שנה", promoImage /images/promo/delonghi-january-2027.jpg, badge text in MachinesShop.tsx. REMOVE after 31.1.27: python3 scripts/remove-delonghi-promo.py

**Dedica EC950.M (added Jan 1 2027, owner approved):** joined the January promo with the duvet ONLY — warranty stays 2 years, so it has no promoImage (the Brimag banner says 3 years). Badge comes from the feature line; the same removal script cleans it. Its `infoImage` (spec sheet) is not part of the promo and stays.
