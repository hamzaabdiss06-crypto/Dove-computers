# Image credits and licensing

All product photographs on this site are real photographs of the named products, sourced online
from public retailer, manufacturer and review listings — none are AI-generated, and none are
Dove Computers' own photography.

## Where each image came from

| File (`public/images/products/`) | Product | Source page |
| --- | --- | --- |
| `hp-probook-440-g11.jpg` | HP ProBook 440 G11 | amazon.com — HP ProBook 440 G11 listing (B0D3XYNWB3) |
| `hp-elitebook-640-g10.jpg` | HP EliteBook 640 G10 | jp.ext.hp.com — EliteBook 640 G10 product page |
| `hp-15-touch.jpg` | HP 15-fd0215dx | walmart.com — HP 15-fd0152wm listing |
| `dell-latitude-7440.jpg` | Dell Latitude 7440 | ebay.com listing 366762719601 |
| `dell-optiplex-3080-tower.jpg` | Dell OptiPlex 3080 Tower | blackmoreit.com — OptiPlex 3080 product page |
| `dell-optiplex-3090-bundle.jpg` | Dell OptiPlex 3090 | amazon.com — Dell OptiPlex 3090 listing (B09RQNFGZM) |
| `dell-24-monitor.jpg` | Dell P2419H | ntelectronic.com — P2419H product page |
| `hp-24fw-monitor.jpg` | HP 24fw | helptechco.com — HP 24fw (3KS62AA) product page |
| `hp-laserjet-pro-4003dw.jpg` | HP LaserJet Pro 4003dw | amazon.ae — HP LaserJet Pro 4003dw listing |
| `hp-color-laserjet-mfp-3303fdn.jpg` | HP Color LaserJet Pro MFP 3303fdn | elnstore.com — 499M7A product page |
| `logitech-mx-keys-mac.jpg` | Logitech MX Keys | tomsguide.com — MX Keys S review photography |
| `ugreen-usb-c-hub.jpg` | UGREEN CM639 | ugreen.pl — CM639 10-in-1 adapter page |
| `transcend-storejet-2tb.jpg` | Transcend StoreJet 25M3 2TB | sweech.co.ke — 2TB StoreJet 25M3 (iron grey) |
| `mikrotik-dynadish-5.jpg` | Mikrotik DynaDish 5 | balticnetworks.com — RBDynaDishG-5HacD product page |

Each image was cropped and padded onto a consistent 1200 × 900 white canvas for catalogue
presentation. Image content is otherwise unchanged.

## Before the site goes live

These images are reference photography used to demonstrate the redesign. Retailer and review-site
photography is normally the copyright of the retailer, reviewer or manufacturer, so for the public
launch either:

1. **Preferred** — replace them with Dove Computers' own photographs of the units in stock. Same
   file names, 4:3 (or square, it is padded automatically), at least 1200 px wide.
2. Or use official manufacturer press/reseller image packs (HP, Dell, Logitech, Mikrotik, Transcend
   and UGREEN all supply these to authorised resellers).
3. Or keep this set only if the business accepts the licensing risk — not recommended for a public
   commercial site.

Swapping images needs no code changes: drop the new files into `public/images/products/` with the
same names, or update the `image` and `imageAlt` fields in `lib/products.ts`.

The Open Graph card (`public/images/og/dove-computers.jpg`) was composed from the HP ProBook
photograph above; regenerate it if that image is replaced.
