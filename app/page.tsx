import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
  Wallet,
} from "lucide-react";
import { HeroVisual } from "@/components/hero-visual";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ProductCard } from "@/components/product-card";
import { EnquiryForm } from "@/components/enquiry-form";
import { MapPanel } from "@/components/map-panel";
import { business, defaultWhatsappMessage, whatsappLink } from "@/lib/business";
import { categories, countInCategory, featuredProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Dove Computers | Computers, Laptops & Accessories in Nairobi, Kenya",
  description:
    "Shop laptops, desktops, monitors, printers, networking equipment and accessories at Dove Computers, Revlon Professional Plaza, Nairobi. Warranty on every product, free CBD delivery, countrywide shipping.",
  alternates: { canonical: "/" },
};

const heroFacts = [
  "Warranty on every product",
  "Free delivery within Nairobi CBD",
  "Lipa na M-Pesa · Till 120534",
  "Countrywide delivery",
];

const supportPoints = [
  {
    index: "01",
    icon: ShieldCheck,
    title: "Genuine stock, warranty included",
    body: "Every product carries a standard warranty, and the cover period is stated per item so you know what you are buying before you pay.",
  },
  {
    index: "02",
    icon: Truck,
    title: "Delivered where you are",
    body: "Free delivery inside the Nairobi CBD, a small fee within the metro area, and courier delivery to major towns across Kenya.",
  },
  {
    index: "03",
    icon: Wallet,
    title: "Pay the way you already pay",
    body: "Lipa na M-Pesa on till 120534, bank transfer against an invoice, or pay on delivery for online orders.",
  },
  {
    index: "04",
    icon: MessageCircle,
    title: "A person answers",
    body: "Call, WhatsApp or walk in. Ask for the exact model, quantity or specification you need and we will confirm price and stock.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ---------------------------------------------------------------- HERO */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div aria-hidden="true" className="absolute inset-0 grid-lines opacity-70" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent"
        />

        <div className="shell relative">
          <div className="grid items-center gap-10 pb-14 pt-14 lg:grid-cols-12 lg:gap-6 lg:pb-20 lg:pt-20">
            <div className="lg:col-span-6 xl:col-span-6">
              <p className="eyebrow text-white/45">
                <span className="mr-3 inline-block h-px w-6 bg-white/25 align-middle" />
                Nairobi CBD · Revlon Professional Plaza
              </p>

              <h1 className="mt-6 text-display-xl text-white">
                Discover technology
                <br className="hidden sm:block" /> that works for you.
              </h1>

              <p className="mt-6 max-w-[46ch] text-[15.5px] leading-relaxed text-white/60">
                Explore computers, laptops and technology essentials with Dove Computers — supplied
                from our shop in Nairobi&apos;s Central Business District and delivered to your door
                anywhere in Kenya.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href="/products" className="btn-accent group px-7">
                  Explore products
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
                <Link href="/contact" className="btn-light px-7">
                  Contact us
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] text-white/45">
                <a href={business.phones[0].tel} className="transition-colors hover:text-white">
                  <Phone className="mr-1.5 inline h-3.5 w-3.5 align-[-2px]" aria-hidden="true" />
                  {business.phones[0].display}
                </a>
                <a
                  href={whatsappLink(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp
                </a>
                <span className="hidden sm:inline" aria-hidden="true">·</span>
                <span>Mon–Fri 8:30am–6:00pm · Sat 9:00am–5:00pm</span>
              </div>
            </div>

            <div className="mt-2 lg:col-span-6 lg:mt-0">
              <HeroVisual />
            </div>
          </div>

          <ul className="grid grid-cols-2 border-t border-white/10 md:grid-cols-4">
            {heroFacts.map((fact, index) => (
              <li
                key={fact}
                className={`py-5 pr-4 text-[11.5px] leading-relaxed text-white/45 ${
                  index !== 0 ? "md:border-l md:border-white/10 md:pl-6" : ""
                }`}
              >
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* -------------------------------------------------------------- BRANDS */}
      <section aria-label="Brands stocked by Dove Computers" className="border-b border-ink-100 bg-paper-50">
        <div className="shell flex flex-col gap-4 py-7 md:flex-row md:items-center md:gap-10">
          <p className="shrink-0 text-[10px] uppercase tracking-[0.24em] text-ink-400">Brands in stock</p>
          <p className="text-[13px] leading-relaxed text-ink-500">
            {business.brands.join("  ·  ")}
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------------- CATEGORIES */}
      <section className="bg-paper py-16 lg:py-24">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Shop by category"
              title="Everything for the desk, the office and the site."
              description="Eight core categories, stocked in the shop and available for order. Filter the catalogue by category, or tell us the model you're after."
              actions={
                <Link href="/products" className="link-underline">
                  View the full catalogue
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-2 border-l border-t border-ink-100 lg:grid-cols-4">
            {categories.map((category, index) => (
              <Reveal key={category.slug} delay={index * 40}>
                <Link
                  href={`/products?category=${category.slug}`}
                  className="group flex h-full min-h-[148px] flex-col justify-between border-b border-r border-ink-100 p-4 transition-colors duration-500 ease-smooth hover:bg-ink sm:min-h-[168px] sm:p-6"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-[10px] tracking-[0.1em] text-ink-300 transition-colors group-hover:text-white/40">
                      {category.index}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-ink-200 transition-all duration-500 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" aria-hidden="true" />
                  </div>
                  <div className="mt-5 sm:mt-8">
                    <h3 className="min-h-[2.6rem] font-display text-[19px] font-medium leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-white">
                      {category.name}
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-ink-400 transition-colors group-hover:text-white/50">
                      {category.blurb}
                    </p>
                    <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-ink-300 transition-colors group-hover:text-white/35">
                      {countInCategory(category.slug)}{" "}
                      {countInCategory(category.slug) === 1 ? "product" : "products"} listed
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ FEATURED */}
      <section className="border-t border-ink-100 bg-paper pb-16 pt-16 lg:pb-24 lg:pt-24">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Selected stock"
              title="A few of the machines on the shelf."
              description="Live examples from the catalogue with published prices. Stock moves quickly — confirm what you need before you travel across town."
              actions={
                <Link href="/products" className="link-underline">
                  Browse everything
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
            {featuredProducts.slice(0, 2).map((product, index) => (
              <ProductCard
                key={product.slug}
                product={product}
                priority={index === 0}
                className="lg:col-span-6"
              />
            ))}
            {featuredProducts.slice(2, 5).map((product) => (
              <ProductCard key={product.slug} product={product} className="lg:col-span-4" />
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------- ABOUT */}
      <section className="border-y border-ink-100 bg-paper-50 py-16 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow">
                <span className="mr-3 inline-block h-px w-6 bg-ink-300 align-middle" />
                About Dove Computers
              </p>
              <h2 className="mt-5 text-display-md text-ink">
                A computer shop in the middle of Nairobi&apos;s business district.
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-ink-500">
                We supply computers, accessories and office technology to individual buyers, small
                businesses, schools and corporate teams — from a counter you can walk up to, and an
                online catalogue you can order from.
              </p>
              <Link href="/about" className="link-underline mt-7">
                More about the business
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <div className="border-t border-ink-200">
                {[
                  {
                    label: "Where we are",
                    value:
                      "Revlon Professional Plaza, Biashara Street / Tubman Road, 1st Floor Suite 2E, Nairobi CBD.",
                  },
                  {
                    label: "What we sell",
                    value:
                      "Laptops and desktops, monitors, printers and inks, networking equipment, storage, keyboards, docks and accessories.",
                  },
                  {
                    label: "Who we supply",
                    value:
                      "Walk-in customers, offices, schools and institutions — single units or bulk orders.",
                  },
                  {
                    label: "How we support",
                    value:
                      "Advice before you buy, warranty cover after, and delivery to your door within Nairobi and to major towns in Kenya.",
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="grid gap-2 border-b border-ink-200 py-5 sm:grid-cols-[140px_1fr] sm:gap-6"
                  >
                    <p className="text-[11px] uppercase tracking-[0.16em] text-ink-400">{row.label}</p>
                    <p className="text-[14px] leading-relaxed text-ink-600">{row.value}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- WHY CHOOSE */}
      <section className="bg-ink py-16 text-white lg:py-24">
        <div className="shell">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="Why buy from us"
              title="The practical things, done properly."
              description="No loyalty programme, no marketing promises — just the four things that decide whether a purchase goes well."
            />
          </Reveal>

          <div className="mt-14 grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {supportPoints.map((point, index) => (
              <Reveal key={point.index} delay={index * 60}>
                <div className="h-full border-b border-white/10 py-8 sm:border-r sm:px-6 sm:last:border-r-0 lg:border-b-0 lg:py-0 lg:pt-8">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-white/30">{point.index}</span>
                    <point.icon className="h-4 w-4 text-white/40" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-display text-[17px] font-medium leading-snug text-white">
                    {point.title}
                  </h3>
                  <p className="mt-3 pb-2 text-[13px] leading-relaxed text-white/50">{point.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- ENQUIRY */}
      <section id="enquiry" className="bg-paper py-16 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow">
                <span className="mr-3 inline-block h-px w-6 bg-ink-300 align-middle" />
                Customer enquiries
              </p>
              <h2 className="mt-5 text-display-md">Tell us what you need.</h2>
              <p className="mt-5 max-w-[42ch] text-[15px] leading-relaxed text-ink-500">
                Send a short message with the model, quantity or specification you have in mind. For
                the fastest answer, message us on WhatsApp — someone in the shop will confirm price
                and stock directly.
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={whatsappLink(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 border border-ink-200 bg-white px-5 py-4 transition-colors hover:border-ink-400"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="h-4 w-4 text-[#128C7E]" aria-hidden="true" />
                    <span className="text-[14px] font-medium">WhatsApp {business.whatsapp.display}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-300" aria-hidden="true" />
                </a>
                <a
                  href={business.phones[0].tel}
                  className="flex items-center justify-between gap-4 border border-ink-200 bg-white px-5 py-4 transition-colors hover:border-ink-400"
                >
                  <span className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-ink-400" aria-hidden="true" />
                    <span className="text-[14px] font-medium">Call {business.phones[0].display}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-300" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${business.email}`}
                  className="flex items-center justify-between gap-4 border border-ink-200 bg-white px-5 py-4 transition-colors hover:border-ink-400"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-ink-400" aria-hidden="true" />
                    <span className="text-[14px] font-medium">{business.email}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-300" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <div className="border border-ink-100 bg-white p-6 sm:p-9">
                <EnquiryForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- CONTACT */}
      <section className="border-t border-ink-100 bg-paper-50 py-16 lg:py-24">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Visit the shop"
              title="Revlon Professional Plaza, Biashara Street."
              description="Come in to see the stock in person, collect an online order, or have us check a specification against what's on the shelf."
            />
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <ul className="space-y-7">
                  <li className="flex gap-4">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
                    <div>
                      <p className="text-[13px] font-medium text-ink">Address</p>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-500">
                        {business.address.building}
                        <br />
                        {business.address.street}
                        <br />
                        {business.address.floor}
                        <br />
                        {business.address.locality}, {business.address.country}
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
                    <div className="w-full">
                      <p className="text-[13px] font-medium text-ink">Opening hours</p>
                      <dl className="mt-2 space-y-1.5">
                        {business.hours.map((entry) => (
                          <div
                            key={entry.day}
                            className="flex items-baseline justify-between gap-4 border-b border-ink-100 pb-1.5 text-[13px] last:border-0"
                          >
                            <dt className="text-ink-500">{entry.day}</dt>
                            <dd className={entry.open ? "text-ink-600" : "text-ink-300"}>{entry.label}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
                    <div>
                      <p className="text-[13px] font-medium text-ink">Telephone</p>
                      <ul className="mt-1.5 space-y-1">
                        {business.phones.map((phone) => (
                          <li key={phone.tel} className="text-[13.5px] text-ink-500">
                            <a href={phone.tel} className="transition-colors hover:text-accent">
                              {phone.display}
                            </a>
                            <span className="ml-2 text-[11.5px] text-ink-300">{phone.label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                </ul>

                <Link href="/contact" className="btn-primary mt-9">
                  Full contact details
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={80}>
                <MapPanel />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- CLOSING BAND */}
      <section className="border-t border-ink-100 bg-paper py-14">
        <div className="shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-display text-[19px] tracking-[-0.01em] text-ink">
              Not sure which model fits your budget?
            </p>
            <p className="mt-1.5 text-[13.5px] text-ink-500">
              Send us the work you do and the budget you have in mind — we&apos;ll suggest two or three options.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/products" className="btn-ghost">
              Browse products
            </Link>
            <a
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
