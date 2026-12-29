# Dove Computers — business research and verification log

Compiled December 2026 from publicly available material. This file records what was verified, where
it came from, what was deliberately left out, and what must be confirmed before launch.

---

## 1. Sources used

| Source | What it established |
| --- | --- |
| `dovecomputers.co.ke` (own site: home, category pages, product pages, FAQ page — indexed copies, as the live site sits behind Cloudflare bot protection during research) | Business description, address, phones, email, social handles, opening hours, payment methods, delivery terms, warranty terms, product names, prices, stock status, specifications |
| Facebook page `dovecomputerske` | Business name variant "Dove Computers & Accessories", social presence |
| Business directories (Kenyabizlist, Cybo, Yellow Pages Kenya, Easy Price Book Kenya) | Address corroboration, additional landline, categories, trading hours (cross-check only) |

No information on this website was taken from unverifiable sources, and no fact was invented to
fill a design gap.

---

## 2. Verified business facts used on the site

**Identity**
- Trading name: **Dove Computers**; also published as **Dove Computers & Accessories**.
- Category: computer and technology retail / computer shop (electronics retail).

**Location**
- **Revlon Professional Plaza**, **Biashara Street / Tubman Road**, Nairobi Central Business
  District, Nairobi County, Kenya.
- Floor/suite as most recently published by Dove Computers: **1st Floor, Suite 2E**.
- Directions cue published in listings: on Tubman Road opposite the Total petrol station,
  off Kimathi Street.

**Contact**
- Mobile / WhatsApp: **0726 032 320** (+254 726 032 320).
- Shop line: **0792 793 349** (+254 792 793 349).
- Landline: **020 221 6720** (+254 202 216 720).
- Email: **info@dovecomputers.co.ke**.
- Facebook: `facebook.com/dovecomputerske` · Instagram: `@dovecomputerske` ·
  X/Twitter: `@dovecomputerske`.

**Trading hours (from the Dove Computers FAQ)**
- Monday–Friday 8:30am–6:00pm · Saturday 9:00am–5:00pm · Sunday closed.

**Commerce facts (from the Dove Computers FAQ)**
- Payment: Lipa na M-Pesa till **120534**, bank transfer against an official invoice, pay on
  delivery for online orders.
- Delivery: free within Nairobi CBD; KSh 200–500 within the Nairobi metro area; courier
  countrywide to major towns; 1–2 hours within Nairobi during working hours; orders before 4pm
  dispatched the same day.
- Warranty: every product carries a standard warranty, with the cover period set per product.
- Bulk/corporate: instalment arrangements offered to pre-certified corporate clients.
- Returns: products carry a return policy, handled by phone/WhatsApp/email.

**Range carried**
Laptops (new and Ex-UK refurbished), desktops, monitors, printers and inks, networking equipment,
storage, keyboards and mice, accessories, software, phones and tablets. Brands named across
Dove Computers' own pages include HP, Dell, Lenovo, Apple, Asus, Acer, Samsung, Canon, Epson,
Brother, Logitech, Mikrotik, Ubiquiti, TP-Link, Seagate, Transcend, WD and UGREEN.

**Products on this site** — 14 listings, each with the price Dove Computers publishes and, where
published, specifications and stock status. Examples: HP ProBook 440 G11 Core Ultra 5 (KSh 95,000),
HP EliteBook 640 G10 Core i5 (KSh 100,000), Dell Latitude 7440 Ex-UK (KSh 43,000, was 45,000),
Dell OptiPlex 3080 Tower (KSh 46,000), Dell 24 Monitor P2419H (KSh 31,000), HP 24fw 23.8"
(KSh 28,000), HP LaserJet Pro 4003dw (KSh 32,000), HP Color LaserJet Pro MFP 3303fdn
(KSh 50,000), Mikrotik DynaDish 5 (KSh 22,500), Transcend StoreJet 25M3S 2TB (KSh 11,000),
Logitech MX Keys for Mac (KSh 15,500), UGREEN CM639 USB-C hub (KSh 6,000).

---

## 3. Deliberately omitted (not verifiable)

These were considered and left out rather than guessed at:

- Founding year or company history ("over ten years of experience" appears in Dove Computers'
  own copy but is not used as a dated claim).
- Certifications, authorised-dealer or partnership status (third-party articles describe HP
  dealership; the business does not state it on its own pages, so it is not claimed).
- Customer reviews, ratings, testimonials, review counts and star scores.
- Employee counts, branch counts beyond the single shop, turnover or order volumes.
- VAT registration number, company registration number, PIN.
- Precise map coordinates (the map links use the verified place name instead).
- Stock quantities, and any price not published by Dove Computers.

---

## 4. Editorial rules applied to the copy

1. No superlatives the business cannot evidence ("best in Kenya", "#1", "leading").
2. No invented urgency ("only 2 left") — availability is either "In stock" (where Dove
   Computers' own listing says so) or "Confirm availability".
3. No fake social proof, no invented statistics, no testimonial markup in structured data.
4. Prices always carry a "published in December 2026, confirm before purchase" note, because
   retail prices move.

---

## 5. Product photography

Every listing carries a real photograph of that model, sourced online from manufacturer, retailer
and review pages — no AI-generated imagery and no 3D renders. Sources are itemised in
[`IMAGE-CREDITS.md`](IMAGE-CREDITS.md), and each product page notes that photography comes from the
manufacturer or retailer and that the shop can send current photos of the actual unit.

**Before launch:** retail photography is normally third-party copyright, so swap in Dove Computers'
own photographs (same file names in `public/images/products/`) or official manufacturer reseller
media packs. No code changes are needed.

## 6. Open items to confirm before launch

| # | Item | Why it matters | Current state on site |
| --- | --- | --- | --- |
| 1 | **Floor and suite** | Dove Computers' own pages publish both "Lower Ground Floor, Shop 6" and "1st Floor, Suite 2E, after mezzanine"; directories add "Shop 2, Ground Floor". | The site displays **1st Floor, Suite 2E**, the wording of the most recent pages. One edit in `lib/business.ts` changes it everywhere. |
| 2 | **Opening hours** | The FAQ says Mon–Fri 8:30am–6:00pm; directories list 8:30–6:30 and 8:00–6:30 variants. | FAQ wording is used: Mon–Fri 8:30am–6:00pm, Sat 9:00am–5:00pm, closed Sunday. |
| 3 | **WhatsApp line** | The FAQ names 0726 032 320 for WhatsApp; a second mobile (0710 719 706) appears on one older page. | 0726 032 320 is used for every WhatsApp link and matches the domain's primary line. |
| 4 | Prices in this catalogue | Retail prices change weekly. | All 14 prices are the published figures with a "confirm before purchase" note; update `lib/products.ts` before launch. |
| 5 | Delivery fee wording | KSh 200–500 metro fee and free CBD delivery come from the FAQ. | Quoted as published. |
| 6 | Photography | Reference photographs are third-party (manufacturer/retailer), not the shop's own units. | Replace with shop photography; see section 5. |
