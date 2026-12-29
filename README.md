# Dove Computers — website

A production-ready marketing and catalogue website for **Dove Computers**, a computer and
technology retailer at Revlon Professional Plaza, Biashara Street / Tubman Road, Nairobi.

Built with Next.js 14 (App Router), TypeScript, Tailwind CSS and Lucide icons. Product photography
is real imagery of the actual models (see `docs/IMAGE-CREDITS.md`); there is no 3D or WebGL on the
site — the hero uses a photograph of a product the shop stocks.

---

## 1. What is in the box

| Page | Route | What it does |
| --- | --- | --- |
| Home | `/` | Hero with a product spotlight, categories, featured stock, about, why-buy-from-us, enquiry form, shop location |
| Products | `/products` | Searchable, filterable, sortable catalogue (URL-synced filters) |
| Product detail | `/products/[slug]` | Large photography, price, availability, specs, enquiry CTAs, related products, Product + Breadcrumb structured data |
| About | `/about` | Business overview, categories, working principles, location and shop facts |
| Contact | `/contact` | Phone / WhatsApp / email, opening hours, payments, enquiry form, lazy-loaded Google Map |
| 404 | any missing route | Branded not-found with routes back into the catalogue |
| API | `POST /api/enquiry` | Validates enquiries, optionally emails them, always returns a WhatsApp fallback link |
| SEO | `/sitemap.xml`, `/robots.txt` | Generated from the product catalogue and site URL |

Global: sticky header with a categories menu, a deliberately designed mobile navigation panel,
floating WhatsApp button, and a footer carrying the full contact block.

---

## 2. Business information policy

Every address, phone number, email, opening hour, price, specification and service claim on the
site comes from Dove Computers' own published material. Nothing was invented. Where sources
disagree, the most recent Dove Computers publication wins.

**Before the site goes live, confirm the three items listed in
[`docs/BUSINESS-RESEARCH.md`](docs/BUSINESS-RESEARCH.md#6-open-items-to-confirm-before-launch):**
floor/suite number, opening hours and the WhatsApp line. They are the only facts where public
sources conflict.

Optional details that could not be verified (company founding year, certifications, authorised
dealer status, review scores, employee counts) are simply absent — the design does not reserve
space for them, so nothing looks missing.

---

## 3. Local development

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # production build
npm run start      # serve the production build
npx tsc --noEmit   # type check
```

Copy `.env.example` to `.env.local` and fill in what you need:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | recommended | Canonical URL used in metadata, sitemap and structured data. Defaults to `https://www.dovecomputers.co.ke`. |
| `RESEND_API_KEY` | optional | If set (together with `ENQUIRY_FROM_EMAIL`), `/api/enquiry` emails each enquiry to the shop. |
| `ENQUIRY_TO_EMAIL` | optional | Where enquiries are mailed. Defaults to `info@dovecomputers.co.ke`. |
| `ENQUIRY_FROM_EMAIL` | optional | Verified sending address on your email provider. |

Without an email provider the enquiry form still works: it validates the message, hands it to the
visitor's WhatsApp with the full text pre-filled, and tells them so. No fake "message sent" state.

---

## 4. Deployment

### Vercel (fastest path)

1. Push this repository to GitHub/GitLab.
2. In Vercel: **Add New → Project → import the repository**. Framework preset is detected
   automatically (Next.js); no build settings need changing.
3. Add the environment variables from the table above under **Settings → Environment Variables**.
4. Deploy, then point `www.dovecomputers.co.ke` (and the apex domain) at Vercel under
   **Settings → Domains**. Vercel issues the TLS certificate automatically.

### Any Node host (VPS, cPanel with Node, Render, Railway)

```bash
npm ci
npm run build
PORT=3000 npm run start        # binds 0.0.0.0
```

Run it behind Nginx/Caddy as a reverse proxy to port 3000, with a process manager
(`pm2 start npm --name dove -- run start`) so it restarts on reboot. Node 18.17+ required.

### Netlify / static-only hosts

The `/api/enquiry` route needs a Node runtime. On hosts without one, either deploy to Vercel, or
delete `app/api/enquiry/route.ts` and point the form's submit handler at a form service — the
WhatsApp fallback keeps working either way.

### Post-launch search setup

1. Add the domain to Google Search Console and submit `https://<domain>/sitemap.xml`.
2. Verify the Google Business Profile for Revlon Professional Plaza and use the same NAP details
   (name, address, phone) as this site — the `ComputerStore` structured data already mirrors them.
3. Keep product prices on this site and on the Google Business Profile in step.

---

## 5. Editing content

All content lives in two files — no CMS required:

- `lib/business.ts` — address, phones, WhatsApp number, email, hours, payments, social links,
  delivery and warranty wording, Google Maps links. Change the phone number in one place and every
  call, WhatsApp and footer link updates.
- `lib/products.ts` — categories and products. To add a product, copy an object, give it a unique
  `slug`, set `category`, and drop a photograph in `public/images/products/` (any aspect ratio —
  4:3, 1200 × 900 looks best). Prices are plain integers in Kenyan Shillings; `wasPrice` adds the
  struck-through original; `availability` is `"in-stock"` or `"confirm"`.

Product pages, the sitemap and the catalogue are generated from this file at build time.

---

## 6. Design and engineering notes

- **Design system:** charcoal `#111417`, warm paper `#f7f7f4`, one electric blue accent `#1f5eff`.
  Instrument Sans for display, Inter for text, hairline rules instead of cards and shadows.
  Full notes in [`docs/DESIGN-NOTES.md`](docs/DESIGN-NOTES.md).
- **Photography:** every listing uses a real photograph of that model (sourced online, credits in
  `docs/IMAGE-CREDITS.md`), normalised onto a consistent 1200 × 900 white canvas. The hero spotlights
  a photograph of stock the shop carries and links straight to that product.
- **Animation:** CSS transitions plus a single IntersectionObserver reveal component. No animation
  library and no WebGL are shipped. Content renders visible by default, so nothing disappears
  without JavaScript.
- **Accessibility:** skip link, semantic landmarks, visible focus rings, keyboard-operable menu and
  filters, `aria-pressed` on filters, labelled form fields with inline errors, reduced-motion
  support, AA-contrast text.
- **Performance:** one font family pair via `next/font` (self-hosted), AVIF/WebP image optimisation
  with `sharp`, no client-side data fetching, static HTML for every page except the enquiry API.
- **SEO:** per-page titles and descriptions, canonical URLs, Open Graph and Twitter cards, JSON-LD
  for `ComputerStore`, `WebSite`, `Product` and `BreadcrumbList`, descriptive alt text, sitemap and
  robots.

---

## 7. Manual QA checklist (all verified on the delivered build)

- [x] Every link and button resolves — no dead `href="#"` anywhere
- [x] Product search matches name, brand, description and specifications
- [x] Category filters update the grid, the result count and the URL
- [x] Sort order (price, name, recommended) works
- [x] Empty search state offers reset and a WhatsApp route out
- [x] Product WhatsApp enquiry link carries the product name in the prefilled message
- [x] Floating WhatsApp button, header CTA and footer CTA all use the verified number
- [x] Contact form validates name, phone and message, then delivers via API → WhatsApp handoff
- [x] Phone numbers are `tel:` links and work on mobile
- [x] Mobile menu opens, traps scroll, closes on navigation
- [x] No horizontal overflow at 390 px, 768 px, 1024 px or 1440 px
- [x] Every product card and detail page shows a real photograph of the model (no placeholders)
- [x] Home, products, product, about and contact pages pass `tsc --noEmit` and `next build`
