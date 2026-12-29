# Design and build notes

Notes for whoever maintains this site — and for the client review. They cover the visual direction,
the layout decisions, the photography approach, and the anti-generic rules the design was held to.

---

## 1. Visual direction

The brief asked for something premium without borrowing another brand's website. The reference points
were professional electronics retail (clean product presentation, honest specification tables) and
the restraint of premium hardware marketing (space, hairline structure, one accent colour).

**Palette**

| Token | Value | Use |
| --- | --- | --- |
| Ink | `#111417` | Dark sections, primary buttons, headline text |
| Paper | `#f7f7f4` | Page background — warm, not clinical white |
| Paper 50 | `#fbfbf9` | Alternating light bands |
| Accent | `#1f5eff` | One electric blue, used only for action and focus |
| Greys | `#333a43 → #e3e6ea` | Text hierarchy, hairlines |

Two decisions keep it away from generic template territory: a warm off-white instead of pure white,
and a single saturated accent used sparingly (buttons, active states, one hairline rule per section).
No gradients as decoration, no glass panels, no glow blobs.

**Type**

- Display: **Instrument Sans** — a contemporary grotesk with slightly narrow proportions, used at
  medium weight with tight tracking (`-0.03em`) so headlines read as typeset, not shouted.
- Text: **Inter**, 15px–16px body, `1.75`–`1.8` line height for paragraphs.
- Micro-labels: 10–11px uppercase with `0.16em`–`0.24em` tracking — the site's quiet structural
  motif, used for eyebrows, table labels and metadata.

Headline scale tops out at `4.6rem` on a 1440px viewport. It is deliberately not full-width or
screen-height: the page's hierarchy comes from spacing, not from gigantic type.

**Structure instead of cards**

The default template move — every section as a row of rounded shadowed cards — is avoided. The site
uses:

- a hairline **grid** for the eight categories (index numbers, thin borders, cells that invert to
  charcoal on hover),
- a **bordered matrix** for the four "why buy from us" points,
- **editorial two-column splits** (5/7 and 6/6) for about, enquiry and contact,
- **ruled tables** in the footer and specification blocks.

Product cards are the one place a card is correct — it is a catalogue — and they stay square-cornered
with a single hairline border and a photographic hover zoom.

---

## 2. Page-by-page intent

- **Home** — hero states what the business does and where it is; four verified facts under a hairline
  rule; category grid; a selection of real stock; what the business is; four purchasing truths; an
  enquiry split with the form on the right; shop location with a map that loads on request.
- **Products** — filters that stay in the URL, so a filtered view can be sent to a colleague; result
  counts announced to screen readers; empty state that routes to WhatsApp rather than a dead end.
- **Product detail** — photography left, decision facts right (price, availability, warranty,
  delivery), then description, specifications and buying notes, then related stock.
- **About** — what the business does, which categories it covers, four working principles, then the
  shop facts. No invented history, no founder story, no fabricated milestones.
- **Contact** — every contact route a customer might use, hours, payments, the form, and the map.

---

## 3. Product photography

The site is built on real product photographs, not renders or generated imagery:

- Each of the 14 listings uses a photograph of that specific model, sourced from manufacturer,
  retailer and review listings (see `docs/IMAGE-CREDITS.md`).
- Photographs are normalised onto a consistent 1200 × 900 white canvas so a mixed set of sources
  reads as one catalogue. The image itself is never retouched.
- Cards use a 4:3 crop with a photograph-driven hover zoom; detail pages show the full frame.
- The hero is a "product spotlight": a photographed laptop in a white stage on the charcoal hero,
  with the model name and published price beneath it, linking straight to the product page. It
  replaces an earlier WebGL hero — the page now ships no 3D library at all.

**For launch:** replace these reference photographs with the shop's own images of the units in
stock (same file names). Retailer photography is normally third-party copyright.

## 4. Anti-generic checklist

| Rule from the brief | How it was handled |
| --- | --- |
| No purple/blue gradient wash | One flat blue accent; gradients appear only as photography lighting and a map placeholder |
| No excessive glassmorphism | None; the sticky header is opaque |
| No random glowing circles | The only soft glow is a light pool behind the hero product photograph |
| No repetitive card grids | Hairline category grid, ruled tables, editorial splits, one bordered matrix |
| No over-rounded components | 0 px corners on panels; pills reserved for buttons |
| No unnecessary animation | Two mechanisms: CSS colour/transform transitions and one scroll reveal; no WebGL |
| No generic AI marketing copy | Concrete language about stock, payment, delivery and warranty; no "elevate", "seamless", "unlock" |
| No oversized headings | Display scale capped at 4.6rem, max two-line headlines |
| No filler whitespace | Section rhythm of 64/96 px with purposeful asymmetric columns |
| No fake social proof | Zero testimonials, ratings, statistics or trust badges |

---

## 5. Accessibility and performance decisions

- Skip link, one `h1` per page, landmark regions, labelled form fields, `aria-pressed` filters,
  `aria-live` result counts, `role="status"` on the form success state.
- Focus rings are visible on every interactive element (2px accent, 3px offset).
- All body text meets WCAG AA against its background; the muted footer text was checked at
  `white/55` on `#111417`.
- `prefers-reduced-motion` disables reveals and smooth scrolling.
- Fonts are self-hosted through `next/font` (no external request, no layout shift).
- Images are optimised to AVIF/WebP with explicit `sizes`; the Google map loads only when asked for.

---

## 6. Verified interactions (tested on the delivered build)

Navigation and menu · product search · category filters · sort orders · empty state · product →
detail → WhatsApp enquiry with the product name prefilled · click-to-call · contact form validation
and submission · floating WhatsApp button (appears after scroll) · map load-on-click · mobile menu
(scroll lock, close on navigate) · 404 page. No horizontal overflow at 390/768/1024/1440 px.
