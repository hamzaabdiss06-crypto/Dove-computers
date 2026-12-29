import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone, Truck, ShieldCheck } from "lucide-react";
import { ProductCatalogue } from "@/components/product-catalogue";
import { categories, products } from "@/lib/products";
import { business, whatsappLink } from "@/lib/business";

export const metadata: Metadata = {
  title: "Products — Laptops, Desktops, Printers & Accessories",
  description:
    "Browse Dove Computers' catalogue of laptops, desktops, monitors, printers, networking equipment, storage and accessories with published prices in Kenyan Shillings. Search and filter by category.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Dove Computers product catalogue",
    description:
      "Laptops, desktops, monitors, printers, networking and accessories from Dove Computers, Nairobi.",
    url: "/products",
  },
};

export default function ProductsPage() {
  return (
    <>
      <section className="border-b border-ink-100 bg-paper">
        <div className="shell pb-10 pt-14 lg:pb-12 lg:pt-16">
          <nav aria-label="Breadcrumb" className="text-[12px] text-ink-400">
            <Link href="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <span className="mx-2 text-ink-300" aria-hidden="true">
              /
            </span>
            <span className="text-ink-600">Products</span>
          </nav>

          <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1 className="text-display-lg text-ink">
                Computers, printers and
                <br className="hidden sm:block" /> the parts around them.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[14.5px] leading-relaxed text-ink-500">
                A working selection of what Dove Computers stocks, with the prices the shop publishes.
                Search by brand or model, or filter by category. If something you need isn&apos;t
                listed, ask us — the shop carries more than any catalogue page can hold.
              </p>
            </div>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-px border border-ink-100 bg-ink-100 sm:grid-cols-4">
            {[
              { label: "Products listed", value: String(products.length) },
              { label: "Categories", value: String(categories.length) },
              { label: "Currency", value: "KES" },
              { label: "Prices updated", value: "Dec 2026" },
            ].map((item) => (
              <div key={item.label} className="bg-white px-5 py-4">
                <dt className="text-[10.5px] uppercase tracking-[0.16em] text-ink-400">{item.label}</dt>
                <dd className="mt-1.5 font-display text-[19px] tracking-[-0.02em] text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="shell py-16">
            <div className="h-10 w-full max-w-md animate-pulse bg-ink-100" />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="h-72 animate-pulse border border-ink-100 bg-white" />
              ))}
            </div>
          </div>
        }
      >
        <ProductCatalogue />
      </Suspense>

      <section className="border-t border-ink-100 bg-paper-50 py-14 lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h2 className="text-display-md text-ink">Can&apos;t see what you need?</h2>
            <p className="mt-4 max-w-[46ch] text-[14.5px] leading-relaxed text-ink-500">
              Ask for a specific model, a quantity for the office, or a specification you were given
              by your IT team. We&apos;ll confirm what is available and what it costs.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={whatsappLink(
                  "Hello Dove Computers, I am looking for a product that is not listed on your website. Could you please help me with the price and availability?",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Ask on WhatsApp
              </a>
              <a href={business.phones[0].tel} className="btn-ghost">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {business.phones[0].display}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <ul className="space-y-6 border-t border-ink-200 pt-6">
              <li className="flex gap-4">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
                <div>
                  <p className="text-[13.5px] font-medium text-ink">Delivery</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-500">
                    {business.delivery.nairobiCbd}. {business.delivery.nairobiMetro}.{" "}
                    {business.delivery.countrywide}.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
                <div>
                  <p className="text-[13.5px] font-medium text-ink">Warranty</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-500">{business.warrantyNote}</p>
                </div>
              </li>
              <li>
                <Link href="/contact" className="link-underline">
                  Payment options and shop details
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
