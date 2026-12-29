/**
 * Product catalogue.
 *
 * Every product, price and specification below is taken from Dove Computers'
 * own published listings on dovecomputers.co.ke (checked December 2026).
 * Nothing is invented: where a specification is not published, the field is
 * left out instead of guessed, and availability is only marked "In stock"
 * where Dove Computers' listing says so.
 *
 * Prices are shown in Kenyan Shillings exactly as published. Prices change;
 * each product page tells the visitor the price was published and asks them to
 * confirm before purchase.
 */

export type CategorySlug =
  | "laptops"
  | "desktops"
  | "monitors"
  | "keyboards-mice"
  | "accessories"
  | "storage"
  | "networking"
  | "printers";

export type Availability = "in-stock" | "confirm";

export type Condition = "New" | "Refurbished (Ex-UK)";

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  blurb: string;
  index: string;
}

export interface Product {
  slug: string;
  name: string;
  brand: string;
  category: CategorySlug;
  condition: Condition;
  price: number | null;
  wasPrice?: number;
  availability: Availability;
  tagline: string;
  description: string;
  highlights: string[];
  specs: { label: string; value: string }[];
  image: string;
  imageAlt: string;
  featured?: boolean;
  pricePublished: string;
}

export const categories: Category[] = [
  {
    slug: "laptops",
    name: "Laptops",
    shortName: "Laptops",
    blurb: "New business laptops and inspected Ex-UK refurbished units.",
    index: "01",
  },
  {
    slug: "desktops",
    name: "Desktop computers",
    shortName: "Desktops",
    blurb: "Office towers and complete desktop-and-monitor bundles.",
    index: "02",
  },
  {
    slug: "monitors",
    name: "Computer monitors",
    shortName: "Monitors",
    blurb: "Everyday office displays from Dell and HP in common sizes.",
    index: "03",
  },
  {
    slug: "keyboards-mice",
    name: "Keyboards & mice",
    shortName: "Keyboards & mice",
    blurb: "Full-size and low-profile keyboards for desk setups.",
    index: "04",
  },
  {
    slug: "accessories",
    name: "Computer accessories",
    shortName: "Accessories",
    blurb: "Docks, adapters and the cables that finish a workstation.",
    index: "05",
  },
  {
    slug: "storage",
    name: "Storage devices",
    shortName: "Storage",
    blurb: "Portable drives and storage for backup and transfer.",
    index: "06",
  },
  {
    slug: "networking",
    name: "Networking equipment",
    shortName: "Networking",
    blurb: "Wireless bridges and antennas for site-to-site links.",
    index: "07",
  },
  {
    slug: "printers",
    name: "Printers & office technology",
    shortName: "Printers",
    blurb: "Mono and colour laser printing for offices and schools.",
    index: "08",
  },
];

export const products: Product[] = [
  {
    slug: "hp-probook-440-g11-core-ultra-5",
    name: "HP ProBook 440 G11 — Intel Core Ultra 5",
    brand: "HP",
    category: "laptops",
    condition: "New",
    price: 95000,
    availability: "confirm",
    tagline: "The current 14-inch ProBook, built for daily office work.",
    description:
      "HP's ProBook 440 G11 is the mainstream business laptop in the current HP line-up, running Intel's Core Ultra 5 generation platform. It is the model Dove Computers recommends most often for offices and institutions buying a laptop that has to hold up to full working days.",
    highlights: [
      "Intel Core Ultra 5 platform",
      "Current-generation HP ProBook series",
      "Suited to office, school and field work",
    ],
    specs: [
      { label: "Brand", value: "HP" },
      { label: "Series", value: "ProBook 440 G11" },
      { label: "Processor", value: "Intel Core Ultra 5" },
      { label: "Condition", value: "New" },
    ],
    image: "/images/products/hp-probook-440-g11.jpg",
    imageAlt: "HP ProBook 440 G11 business laptop photographed open on a white background",
    featured: true,
    pricePublished: "December 2026",
  },
  {
    slug: "hp-elitebook-640-g10-core-i5",
    name: "HP EliteBook 640 G10 — Intel Core i5",
    brand: "HP",
    category: "laptops",
    condition: "New",
    price: 100000,
    availability: "confirm",
    tagline: "HP's managed-lifecycle business notebook.",
    description:
      "The EliteBook 640 G10 sits in HP's business fleet range: the series organisations buy when laptops have to be deployed, secured and supported in numbers. Listed by Dove Computers at KSh 100,000.",
    highlights: [
      "Intel Core i5 processor",
      "HP EliteBook business series",
      "Fleet-friendly choice for teams",
    ],
    specs: [
      { label: "Brand", value: "HP" },
      { label: "Series", value: "EliteBook 640 G10" },
      { label: "Processor", value: "Intel Core i5" },
      { label: "Condition", value: "New" },
    ],
    image: "/images/products/hp-elitebook-640-g10.jpg",
    imageAlt: "HP EliteBook 640 G10 business laptop open with a Windows desktop on screen",
    featured: true,
    pricePublished: "December 2026",
  },
  {
    slug: "hp-15-fd0215dx-core-i5-touchscreen",
    name: "HP 15-fd0215dx — Core i5 Touchscreen",
    brand: "HP",
    category: "laptops",
    condition: "New",
    price: 75000,
    availability: "confirm",
    tagline: "A 15-inch touchscreen HP laptop for everyday work.",
    description:
      "A full-size HP 15 with a touchscreen display — the practical option for a home office, a student or a front-desk machine where screen space matters more than portability.",
    highlights: ["Touchscreen display", "Full-size 15-inch HP notebook", "Intel Core i5 processor"],
    specs: [
      { label: "Brand", value: "HP" },
      { label: "Series", value: "HP 15 (15-fd0215dx)" },
      { label: "Processor", value: "Intel Core i5" },
      { label: "Display", value: "Touchscreen" },
      { label: "Condition", value: "New" },
    ],
    image: "/images/products/hp-15-touch.jpg",
    imageAlt: "HP 15 laptop in silver, photographed from the rear on a white background",
    pricePublished: "December 2026",
  },
  {
    slug: "dell-latitude-7440-ex-uk",
    name: "Dell Latitude 7440 — Ex-UK Refurbished",
    brand: "Dell",
    category: "laptops",
    condition: "Refurbished (Ex-UK)",
    price: 43000,
    wasPrice: 45000,
    availability: "confirm",
    tagline: "A 14-inch Latitude business ultrabook at a refurbished price.",
    description:
      "Dove Computers' Ex-UK laptops are previously used business machines sourced from the United Kingdom and sold at a lower price than new stock. This Latitude 7440 ships with an Intel Core i5, 4 GB of memory and a 500 GB hard drive, with Wi-Fi, webcam and a 14-inch screen.",
    highlights: [
      "Intel Core i5 with 4 GB RAM and 500 GB HDD",
      "14-inch display, Wi-Fi and built-in camera",
      "Inspected Ex-UK refurbished stock",
    ],
    specs: [
      { label: "Brand", value: "Dell" },
      { label: "Series", value: "Latitude 7440" },
      { label: "Processor", value: "Intel Core i5" },
      { label: "Memory", value: "4 GB" },
      { label: "Storage", value: "500 GB HDD" },
      { label: "Display", value: '14" with built-in camera' },
      { label: "Condition", value: "Refurbished (Ex-UK)" },
    ],
    image: "/images/products/dell-latitude-7440.jpg",
    imageAlt: "Dell Latitude 7440 business laptop open, photographed on a white background",
    featured: true,
    pricePublished: "December 2026",
  },
  {
    slug: "dell-optiplex-3080-tower-core-i5",
    name: "Dell OptiPlex 3080 Tower — Core i5",
    brand: "Dell",
    category: "desktops",
    condition: "New",
    price: 46000,
    availability: "confirm",
    tagline: "The dependable office desktop.",
    description:
      "Dell's OptiPlex tower is the standard small-office desktop: a compact chassis that sits under or beside a desk, easy to service and straightforward to roll out across a floor of workstations.",
    highlights: ["Compact tower chassis", "Intel Core i5 processor", "Serviceable office specification"],
    specs: [
      { label: "Brand", value: "Dell" },
      { label: "Series", value: "OptiPlex 3080" },
      { label: "Form factor", value: "Tower" },
      { label: "Processor", value: "Intel Core i5" },
      { label: "Condition", value: "New" },
    ],
    image: "/images/products/dell-optiplex-3080-tower.jpg",
    imageAlt: "Dell OptiPlex 3080 desktop tower photographed on a white background",
    featured: true,
    pricePublished: "December 2026",
  },
  {
    slug: "dell-optiplex-3090-core-i7-22-inch-bundle",
    name: 'Dell OptiPlex 3090 Core i7 with 22" Monitor',
    brand: "Dell",
    category: "desktops",
    condition: "New",
    price: 96000,
    availability: "confirm",
    tagline: "Desktop and display together, ready for a desk.",
    description:
      'A complete workstation: the Dell OptiPlex 3090 with an Intel Core i7, 4 GB of memory and a 1 TB hard drive, paired by Dove Computers with a 22" TFT monitor.',
    highlights: ["Includes a 22-inch monitor", "Intel Core i7 processor", "4 GB RAM with 1 TB storage"],
    specs: [
      { label: "Brand", value: "Dell" },
      { label: "Series", value: "OptiPlex 3090" },
      { label: "Processor", value: "Intel Core i7" },
      { label: "Memory", value: "4 GB" },
      { label: "Storage", value: "1 TB" },
      { label: "Included display", value: '22" TFT monitor' },
      { label: "Condition", value: "New" },
    ],
    image: "/images/products/dell-optiplex-3090-bundle.jpg",
    imageAlt: "Dell OptiPlex 3090 desktop tower photographed on a white background",
    pricePublished: "December 2026",
  },
  {
    slug: "dell-24-inch-monitor-p2419h",
    name: "Dell 24 Monitor — P2419H",
    brand: "Dell",
    category: "monitors",
    condition: "New",
    price: 31000,
    wasPrice: 32000,
    availability: "confirm",
    tagline: "IPS panel, thin bezel, business-standard connectivity.",
    description:
      "Dell's 24-inch P-series display uses an IPS panel with a three-sided thin bezel, so two of them sit together cleanly on one desk. Inputs cover HDMI, DisplayPort and VGA, and a USB upstream port feeds two downstream USB ports. The stand adjusts for height and tilt and the panel is flicker-free.",
    highlights: [
      "IPS panel with a three-sided thin bezel",
      "HDMI, DisplayPort, VGA and USB hub",
      "Height-adjustable, flicker-free display",
    ],
    specs: [
      { label: "Brand", value: "Dell" },
      { label: "Model", value: "P2419H" },
      { label: "Screen size", value: '23.8" (24" class)' },
      { label: "Panel", value: "IPS" },
      { label: "Contrast ratio", value: "1000:1" },
      { label: "Ports", value: "HDMI, DisplayPort, VGA, USB upstream + 2 downstream" },
      { label: "In the box", value: "Power cable, DisplayPort cable, USB 3.0 upstream cable" },
    ],
    image: "/images/products/dell-24-monitor.jpg",
    imageAlt: "Dell P2419H 24-inch monitor showing a landscape wallpaper, on a white background",
    featured: true,
    pricePublished: "December 2026",
  },
  {
    slug: "hp-24fw-23-8-inch-monitor",
    name: 'HP 24fw 23.8" Full-HD IPS Monitor',
    brand: "HP",
    category: "monitors",
    condition: "New",
    price: 28000,
    wasPrice: 35000,
    availability: "confirm",
    tagline: "An ultraslim 23.8-inch display for everyday work.",
    description:
      "HP's 24fw is an ultraslim 23.8-inch Full-HD monitor with an IPS panel — a low-profile display that keeps a desk light and still gives you a full working canvas.",
    highlights: ["23.8-inch Full-HD IPS panel", "Ultraslim profile", "Everyday office display"],
    specs: [
      { label: "Brand", value: "HP" },
      { label: "Model", value: "24fw" },
      { label: "Screen size", value: '23.8"' },
      { label: "Resolution", value: "Full HD (1920 × 1080)" },
      { label: "Panel", value: "IPS" },
    ],
    image: "/images/products/hp-24fw-monitor.jpg",
    imageAlt: "HP 24fw 23.8-inch monitor photographed on a white background",
    pricePublished: "December 2026",
  },
  {
    slug: "hp-laserjet-pro-4003dw",
    name: "HP LaserJet Pro 4003dw",
    brand: "HP",
    category: "printers",
    condition: "New",
    price: 32000,
    availability: "confirm",
    tagline: "Wireless mono laser printing for a busy office.",
    description:
      "A mono laser printer from HP's LaserJet Pro range with built-in wireless and duplex printing — sized for a small office or a workgroup that prints documents every day.",
    highlights: ["Mono laser printing", "Wireless and duplex", "HP LaserJet Pro range"],
    specs: [
      { label: "Brand", value: "HP" },
      { label: "Series", value: "LaserJet Pro 4003dw" },
      { label: "Print technology", value: "Monochrome laser" },
      { label: "Connectivity", value: "USB, Ethernet, Wi-Fi" },
    ],
    image: "/images/products/hp-laserjet-pro-4003dw.jpg",
    imageAlt: "HP LaserJet Pro 4003dw mono laser office printer on a white background",
    pricePublished: "December 2026",
  },
  {
    slug: "hp-color-laserjet-pro-mfp-3303fdn",
    name: "HP Color LaserJet Pro MFP 3303fdn",
    brand: "HP",
    category: "printers",
    condition: "New",
    price: 50000,
    availability: "confirm",
    tagline: "Colour print, scan, copy and fax in one unit.",
    description:
      "A colour laser multifunction printer with an automatic document feeder and a touchscreen control panel. Print, scan, copy and fax from one machine — the usual pick for a front office that handles colour documents and paperwork.",
    highlights: [
      "Colour laser print, scan, copy and fax",
      "Automatic document feeder",
      "Touchscreen control panel",
    ],
    specs: [
      { label: "Brand", value: "HP" },
      { label: "Series", value: "Color LaserJet Pro MFP 3303fdn" },
      { label: "Functions", value: "Print, scan, copy, fax" },
      { label: "Print technology", value: "Colour laser" },
      { label: "Document feeder", value: "Automatic (ADF)" },
    ],
    image: "/images/products/hp-color-laserjet-mfp-3303fdn.jpg",
    imageAlt: "HP Color LaserJet Pro MFP 3303fdn colour laser multifunction printer on a white background",
    pricePublished: "December 2026",
  },
  {
    slug: "logitech-mx-keys-for-mac",
    name: "Logitech MX Keys for Mac",
    brand: "Logitech",
    category: "keyboards-mice",
    condition: "New",
    price: 15500,
    availability: "confirm",
    tagline: "Low-profile wireless keyboard with backlit keys.",
    description:
      "Logitech's MX Keys is a full-size, low-profile wireless keyboard with illuminated keys and a Mac layout. Quiet, solid and built for long typing days at a fixed desk.",
    highlights: ["Low-profile, backlit keys", "Mac layout", "Wireless with multi-device pairing"],
    specs: [
      { label: "Brand", value: "Logitech" },
      { label: "Model", value: "MX Keys for Mac" },
      { label: "Layout", value: "Mac" },
      { label: "Connection", value: "Wireless" },
    ],
    image: "/images/products/logitech-mx-keys-mac.jpg",
    imageAlt: "Logitech MX Keys low-profile wireless keyboard photographed on a desk",
    pricePublished: "December 2026",
  },
  {
    slug: "ugreen-10-in-1-usb-c-multifunction-adapter",
    name: "UGREEN 10-in-1 USB-C Multifunction Adapter (CM639)",
    brand: "UGREEN",
    category: "accessories",
    condition: "New",
    price: 6000,
    availability: "confirm",
    tagline: "Ten ports from one USB-C connection.",
    description:
      "UGREEN's CM639 hub expands a single USB-C port into dual 4K HDMI outputs, Ethernet, high-speed USB ports and a card reader — the adapter that turns a thin laptop into a full desk setup.",
    highlights: ["Dual 4K HDMI output", "Ethernet and high-speed USB ports", "Single-cable desk connection"],
    specs: [
      { label: "Brand", value: "UGREEN" },
      { label: "Model", value: "CM639" },
      { label: "Ports", value: "10-in-1" },
      { label: "Display output", value: "Dual 4K HDMI" },
      { label: "Networking", value: "Gigabit Ethernet" },
    ],
    image: "/images/products/ugreen-usb-c-hub.jpg",
    imageAlt: "UGREEN CM639 10-in-1 USB-C multiport adapter with its attached cable",
    pricePublished: "December 2026",
  },
  {
    slug: "transcend-storejet-25m3s-2tb",
    name: "Transcend StoreJet 25M3S 2TB External Drive",
    brand: "Transcend",
    category: "storage",
    condition: "New",
    price: 11000,
    availability: "confirm",
    tagline: "Rugged 2 TB portable storage for backup.",
    description:
      "A 2 TB USB 3.1 portable hard drive in Transcend's shock-resistant StoreJet casing, with a one-touch auto-backup button and support for 256-bit AES file and folder encryption through Transcend Elite software.",
    highlights: [
      "2 TB capacity over USB 3.1 Gen 1",
      "Three-stage shock protection",
      "One-touch auto-backup button",
    ],
    specs: [
      { label: "Brand", value: "Transcend" },
      { label: "Model", value: "StoreJet 25M3S (TS2TSJ25M3S)" },
      { label: "Capacity", value: "2 TB" },
      { label: "Interface", value: "USB 3.1 Gen 1" },
      { label: "Form factor", value: '2.5"' },
      { label: "Software", value: "Transcend Elite, RecoveRx" },
    ],
    image: "/images/products/transcend-storejet-2tb.jpg",
    imageAlt: "Transcend StoreJet 25M3 2TB portable external hard drive in iron grey",
    pricePublished: "December 2026",
  },
  {
    slug: "mikrotik-dynadish-5-outdoor-antenna",
    name: "Mikrotik DynaDish 5 Outdoor Antenna",
    brand: "Mikrotik",
    category: "networking",
    condition: "New",
    price: 22500,
    wasPrice: 25000,
    availability: "confirm",
    tagline: "Outdoor wireless link hardware for long distances.",
    description:
      "Mikrotik's DynaDish 5 is an outdoor wireless antenna used to build point-to-point links between buildings — the kit installers reach for when a site needs connectivity beyond what an indoor router can cover.",
    highlights: ["Outdoor wireless antenna", "Point-to-point link hardware", "Mikrotik RouterOS device"],
    specs: [
      { label: "Brand", value: "Mikrotik" },
      { label: "Model", value: "DynaDish 5" },
      { label: "Use", value: "Outdoor point-to-point link" },
    ],
    image: "/images/products/mikrotik-dynadish-5.jpg",
    imageAlt: "Mikrotik DynaDish 5 outdoor wireless antenna with mounting bracket",
    pricePublished: "December 2026",
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function productsInCategory(slug: CategorySlug) {
  return products.filter((product) => product.category === slug);
}

export function countInCategory(slug: CategorySlug) {
  return productsInCategory(slug).length;
}

export function relatedProducts(product: Product, limit = 3) {
  const sameCategory = products.filter(
    (item) => item.category === product.category && item.slug !== product.slug,
  );
  const others = products.filter(
    (item) => item.category !== product.category && item.slug !== product.slug,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export const featuredProducts = products.filter((product) => product.featured);

export function formatPrice(value: number | null) {
  if (value === null) return "Price on request";
  return `KSh ${value.toLocaleString("en-KE")}`;
}
