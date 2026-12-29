/**
 * Single source of truth for Dove Computers business information.
 *
 * Every value in this file is taken from publicly published Dove Computers
 * material (dovecomputers.co.ke, its FAQ page, and its own social profiles)
 * or from public business directories. Nothing here is invented. Where public
 * sources disagree, see docs/BUSINESS-RESEARCH.md — the value used on the site
 * is the one published most recently by Dove Computers itself.
 */

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.dovecomputers.co.ke"
).replace(/\/$/, "");

export const business = {
  name: "Dove Computers",
  legalName: "Dove Computers & Accessories",
  tagline: "Computers, laptops & technology essentials in Nairobi",
  shortDescription:
    "Dove Computers is a computer and technology retailer in Nairobi's Central Business District, supplying laptops, desktops, monitors, printers, networking equipment and accessories to individuals, offices, schools and corporate buyers across Kenya.",
  founded: null, // Not verified — deliberately omitted rather than invented.

  /** Address as published by Dove Computers (contact + product pages, 2025–2026). */
  address: {
    building: "Revlon Professional Plaza",
    street: "Biashara Street / Tubman Road",
    floor: "1st Floor, Suite 2E",
    locality: "Nairobi",
    region: "Nairobi County",
    country: "Kenya",
    countryCode: "KE",
    // Coordinates are intentionally not published: not verified from an official source.
  },

  /** Primary line published on the current site, and the number their own FAQ lists for WhatsApp. */
  whatsapp: {
    e164: "254726032320",
    display: "+254 726 032 320",
  },

  /** `tel` values carry the scheme so they can be dropped straight into an href. */
  phones: [
    { label: "Sales & WhatsApp", display: "0726 032 320", e164: "+254726032320", tel: "tel:+254726032320" },
    { label: "Shop line", display: "0792 793 349", e164: "+254792793349", tel: "tel:+254792793349" },
    { label: "Landline", display: "020 221 6720", e164: "+254202216720", tel: "tel:+254202216720" },
  ],

  email: "info@dovecomputers.co.ke",

  /** Opening hours as published in the Dove Computers FAQ. */
  hours: [
    { day: "Monday", open: "08:30", close: "18:00", label: "8:30 am – 6:00 pm" },
    { day: "Tuesday", open: "08:30", close: "18:00", label: "8:30 am – 6:00 pm" },
    { day: "Wednesday", open: "08:30", close: "18:00", label: "8:30 am – 6:00 pm" },
    { day: "Thursday", open: "08:30", close: "18:00", label: "8:30 am – 6:00 pm" },
    { day: "Friday", open: "08:30", close: "18:00", label: "8:30 am – 6:00 pm" },
    { day: "Saturday", open: "09:00", close: "17:00", label: "9:00 am – 5:00 pm" },
    { day: "Sunday", open: null, close: null, label: "Closed" },
  ] as const,

  social: {
    facebook: "https://www.facebook.com/dovecomputerske/",
    instagram: "https://www.instagram.com/dovecomputerske/",
    twitter: "https://twitter.com/dovecomputerske",
  },

  /** Payment + service facts published in the Dove Computers FAQ. */
  payments: [
    { name: "Lipa na M-Pesa", detail: "Till number 120534" },
    { name: "Bank transfer", detail: "Against an official invoice" },
    { name: "Pay on delivery", detail: "Available on online orders" },
  ],

  delivery: {
    nairobiCbd: "Free within Nairobi CBD",
    nairobiMetro: "KSh 200 – 500 within the Nairobi metro area",
    countrywide: "Delivered countrywide — courier fee depends on the destination",
    sameDay: "Orders placed before 4 pm are dispatched the same day within Nairobi",
  },

  warrantyNote:
    "Every product is covered by a standard warranty. Cover period is set per product, so confirm the exact terms for the item you are buying.",

  /** Verified brand lines carried by Dove Computers. */
  brands: [
    "HP",
    "Dell",
    "Lenovo",
    "Apple",
    "Asus",
    "Acer",
    "Samsung",
    "Canon",
    "Epson",
    "Brother",
    "Logitech",
    "Mikrotik",
    "Ubiquiti",
    "TP-Link",
    "Seagate",
    "Transcend",
    "WD",
    "UGREEN",
  ],

  mapsQuery: "Revlon Professional Plaza, Biashara Street, Nairobi, Kenya",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Revlon+Professional+Plaza,+Biashara+Street,+Nairobi,+Kenya",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Revlon+Professional+Plaza,+Biashara+Street,+Nairobi,+Kenya&hl=en&z=17&output=embed",
  mapPlaceUrl:
    "https://www.google.com/maps/search/?api=1&query=Revlon+Professional+Plaza,+Biashara+Street,+Nairobi,+Kenya",
} as const;

export const fullAddress = `${business.address.building}, ${business.address.street}, ${business.address.floor}, ${business.address.locality}, ${business.address.country}`;

/** WhatsApp deep link. Works on desktop (WhatsApp Web) and mobile (native app). */
export function whatsappLink(message: string) {
  return `https://wa.me/${business.whatsapp.e164}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsappMessage =
  "Hello Dove Computers, I would like to enquire about a product and its availability.";

export function productEnquiryMessage(productName: string) {
  return `Hello Dove Computers, I am interested in ${productName}. Could you please share more information about the price and availability?`;
}
