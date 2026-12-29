import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MessageCircle, Phone, ShieldCheck, Truck } from "lucide-react";
import {
  formatPrice,
  getCategory,
  getProduct,
  products,
  relatedProducts,
} from "@/lib/products";
import { business, productEnquiryMessage, siteUrl, whatsappLink } from "@/lib/business";
import { ProductCard } from "@/components/product-card";
import { ProductPhoto } from "@/components/product-photo";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProduct(params.slug);
  if (!product) return { title: "Product not found" };

  const category = getCategory(product.category);
  const priceLabel = product.price ? `${formatPrice(product.price)}` : "Price on request";

  return {
    title: `${product.name} — ${priceLabel}`,
    description: `${product.name} at Dove Computers, Nairobi. ${product.tagline} ${priceLabel}. ${product.brand} ${category?.name ?? ""} available from our shop in Nairobi CBD with delivery across Kenya.`,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      type: "website",
      title: `${product.name} — Dove Computers`,
      description: `${product.tagline} ${priceLabel} at Dove Computers, Nairobi.`,
      url: `/products/${product.slug}`,
      images: [{ url: product.image, alt: product.imageAlt }],
    },
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = relatedProducts(product);
  const enquiryMessage = productEnquiryMessage(product.name);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: [`${siteUrl}${product.image}`],
    description: product.description,
    brand: { "@type": "Brand", name: product.brand },
    category: category?.name,
    itemCondition:
      product.condition === "New"
        ? "https://schema.org/NewCondition"
        : "https://schema.org/RefurbishedCondition",
    offers: product.price
      ? {
          "@type": "Offer",
          url: `${siteUrl}/products/${product.slug}`,
          priceCurrency: "KES",
          price: product.price,
          availability:
            product.availability === "in-stock"
              ? "https://schema.org/InStock"
              : "https://schema.org/InStoreOnly",
          seller: { "@type": "ComputerStore", name: business.name, "@id": `${siteUrl}/#store` },
        }
      : undefined,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Products", item: `${siteUrl}/products` },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${siteUrl}/products/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <div className="border-b border-ink-100 bg-paper">
        <div className="shell py-5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[12px] text-ink-400">
            <Link href="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <span aria-hidden="true" className="text-ink-300">
              /
            </span>
            <Link href="/products" className="transition-colors hover:text-ink">
              Products
            </Link>
            <span aria-hidden="true" className="text-ink-300">
              /
            </span>
            <Link
              href={`/products?category=${product.category}`}
              className="transition-colors hover:text-ink"
            >
              {category?.shortName}
            </Link>
            <span aria-hidden="true" className="text-ink-300">
              /
            </span>
            <span className="text-ink-600">{product.name}</span>
          </nav>
        </div>
      </div>

      <section className="bg-paper">
        <div className="shell grid gap-10 py-10 lg:grid-cols-12 lg:gap-14 lg:py-14">
          {/* Image */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden border border-ink-100 bg-[#f1f2f0]">
              <div className="relative aspect-[4/3]">
                <ProductPhoto
                  product={product}
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>
              {product.condition === "Refurbished (Ex-UK)" && (
                <span className="absolute left-4 top-4 bg-white/92 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-500">
                  Refurbished · Ex-UK
                </span>
              )}
            </div>
            <p className="mt-3 text-[11.5px] leading-relaxed text-ink-400">
              Photography shows this model as published by the manufacturer or retailer. Ask us on
              WhatsApp for current photos of the unit in stock.
            </p>
          </div>

          {/* Details */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.18em] text-ink-400">
              <span>{product.brand}</span>
              <span aria-hidden="true" className="h-2.5 w-px bg-ink-200" />
              <span>{product.condition}</span>
            </div>

            <h1 className="mt-3 text-display-md text-ink">{product.name}</h1>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{product.tagline}</p>

            <div className="mt-7 flex flex-wrap items-end gap-x-4 gap-y-2 border-y border-ink-100 py-5">
              <p className="font-display text-[30px] font-semibold tracking-[-0.03em] text-ink">
                {formatPrice(product.price)}
              </p>
              {product.wasPrice && (
                <p className="pb-1.5 text-[14px] text-ink-300 line-through">{formatPrice(product.wasPrice)}</p>
              )}
              <span className="flex items-center gap-1.5 pb-2 text-[12px] text-ink-500">
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${
                    product.availability === "in-stock" ? "bg-emerald-500" : "bg-ink-300"
                  }`}
                />
                {product.availability === "in-stock" ? "In stock" : "Confirm availability"}
              </span>
            </div>
            <p className="mt-3 text-[11.5px] leading-relaxed text-ink-400">
              Price as published by Dove Computers in {product.pricePublished}. Prices exclude VAT
              unless stated and may change — confirm before you pay.
            </p>

            <div className="mt-7 flex flex-col gap-3">
              <a
                href={whatsappLink(enquiryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent w-full justify-center"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire about this product
              </a>
              <a href={business.phones[0].tel} className="btn-ghost w-full justify-center">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {business.phones[0].display}
              </a>
            </div>

            {product.highlights.length > 0 && (
              <ul className="mt-8 space-y-2.5">
                {product.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 text-[13.5px] leading-relaxed text-ink-600">
                    <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {highlight}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 space-y-4 border-t border-ink-100 pt-6">
              <div className="flex gap-3">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
                <p className="text-[12.5px] leading-relaxed text-ink-500">
                  {business.delivery.nairobiCbd}. {business.delivery.countrywide}.
                </p>
              </div>
              <div className="flex gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
                <p className="text-[12.5px] leading-relaxed text-ink-500">{business.warrantyNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description + specifications */}
      <section className="border-y border-ink-100 bg-white">
        <div className="shell grid gap-10 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20">
          <div className="lg:col-span-7">
            <h2 className="text-display-md text-ink">About this product</h2>
            <p className="mt-5 text-[15px] leading-[1.8] text-ink-600">{product.description}</p>

            <div className="mt-10 grid gap-x-10 gap-y-6 border-t border-ink-100 pt-8 sm:grid-cols-2">
              {[
                {
                  title: "How to pay",
                  body: "Lipa na M-Pesa on till 120534, bank transfer against an invoice, or pay on delivery for online orders.",
                },
                {
                  title: "Delivery",
                  body: `${business.delivery.nairobiCbd}. ${business.delivery.nairobiMetro}. ${business.delivery.countrywide}.`,
                },
                {
                  title: "Before you buy",
                  body: "Confirm the exact configuration and warranty period with our team — stock and specifications can differ between batches.",
                },
                {
                  title: "Collecting in person",
                  body: `Collect from ${business.address.building}, ${business.address.street}, ${business.address.floor}, Nairobi.`,
                },
              ].map((note) => (
                <div key={note.title}>
                  <p className="text-[12.5px] font-medium text-ink">{note.title}</p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-500">{note.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <h2 className="text-[11px] uppercase tracking-[0.22em] text-ink-400">Specifications</h2>
            <dl className="mt-5 border-t border-ink-100">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-6 border-b border-ink-100 py-3.5"
                >
                  <dt className="text-[12.5px] text-ink-400">{spec.label}</dt>
                  <dd className="text-right text-[13px] font-medium text-ink-600">{spec.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[11.5px] leading-relaxed text-ink-400">
              Specifications as published by Dove Computers for this listing. Confirm the exact
              configuration of the unit you receive before purchase.
            </p>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-paper py-14 lg:py-20">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-display-md text-ink">You might also consider</h2>
            <Link href="/products" className="link-underline">
              All products
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>

          <Link href="/products" className="link-underline mt-10">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to the catalogue
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([productSchema, breadcrumbSchema]) }}
      />
    </>
  );
}
