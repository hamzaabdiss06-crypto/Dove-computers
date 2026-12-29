import { business, siteUrl } from "@/lib/business";
import { categories } from "@/lib/products";

export const baseKeywords = [
  "computer shop Kenya",
  "computers and laptops Nairobi",
  "laptop shop Nairobi",
  "computer accessories Kenya",
  "computer retailer Nairobi",
  "technology products Kenya",
  "printers Nairobi",
  "networking equipment Kenya",
  ...categories.map((category) => `${category.name} Kenya`),
];

/** schema.org ComputerStore record built only from verified business information. */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ComputerStore",
    "@id": `${siteUrl}/#store`,
    name: business.name,
    legalName: business.legalName,
    description: business.shortDescription,
    url: siteUrl,
    telephone: business.phones.map((phone) => phone.e164),
    email: business.email,
    image: `${siteUrl}/images/products/hp-probook-440-g11.jpg`,
    priceRange: "KSh",
    currenciesAccepted: "KES",
    paymentAccepted: "M-Pesa, Bank transfer, Cash, Card",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${business.address.building}, ${business.address.street}, ${business.address.floor}`,
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      addressCountry: business.address.countryCode,
    },
    areaServed: {
      "@type": "Country",
      name: "Kenya",
    },
    openingHoursSpecification: business.hours
      .filter((entry) => entry.open && entry.close)
      .map((entry) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${entry.day}`,
        opens: entry.open,
        closes: entry.close,
      })),
    sameAs: [business.social.facebook, business.social.instagram, business.social.twitter],
    hasMap: business.mapPlaceUrl,
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: business.name,
    publisher: { "@id": `${siteUrl}/#store` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/products?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}
