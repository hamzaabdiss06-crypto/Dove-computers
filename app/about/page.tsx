import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { categories } from "@/lib/products";
import { business, defaultWhatsappMessage, whatsappLink } from "@/lib/business";

export const metadata: Metadata = {
  title: "About Dove Computers — Computer Retailer in Nairobi",
  description:
    "Dove Computers & Accessories is a computer and technology retailer based at Revlon Professional Plaza on Biashara Street, Nairobi. Learn what we stock, who we supply and how we support customers.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Dove Computers",
    description:
      "A computer and technology retailer in Nairobi's Central Business District, supplying homes, offices, schools and corporate buyers across Kenya.",
    url: "/about",
  },
};

const principles = [
  {
    title: "Advice before the sale",
    body: "Tell us the work the machine has to do and the budget you have. We will point you at the specification that fits rather than the most expensive option on the shelf.",
  },
  {
    title: "Prices stated up front",
    body: "Listings on this site show the price the shop publishes. Anything that has changed gets confirmed with you before an order is taken.",
  },
  {
    title: "Warranty that means something",
    body: "Every product is covered by a standard warranty. We tell you the cover period before you pay, and we handle the follow-up if something fails.",
  },
  {
    title: "Delivery you can plan around",
    body: "Free within the Nairobi CBD, a small fee within the metro area, and courier delivery to major towns in Kenya.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-ink-100 bg-paper">
        <div className="shell py-14 lg:py-20">
          <nav aria-label="Breadcrumb" className="text-[12px] text-ink-400">
            <Link href="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <span className="mx-2 text-ink-300" aria-hidden="true">
              /
            </span>
            <span className="text-ink-600">About</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="eyebrow">
                <span className="mr-3 inline-block h-px w-6 bg-ink-300 align-middle" />
                About the business
              </p>
              <h1 className="mt-5 text-display-lg text-ink">
                A technology retailer in Nairobi&apos;s business district.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.8] text-ink-500">
                Dove Computers &amp; Accessories sells computers, accessories and office technology
                from a shop at Revlon Professional Plaza on Biashara Street, and through an online
                catalogue with delivery across Kenya.
              </p>
              <p className="mt-4 text-[15px] leading-[1.8] text-ink-500">
                Our customers are individuals buying a single laptop, offices fitting out a floor,
                schools and institutions ordering in quantity, and IT teams sourcing specific parts.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="text-display-md text-ink">What we focus on</h2>
              <p className="mt-5 text-[15px] leading-[1.8] text-ink-500">
                Practical computing: the machines and hardware that keep an office, a school or a
                small business running day to day. That means business laptops and desktops,
                displays, printing, networking and the accessories that connect them.
              </p>
              <p className="mt-4 text-[15px] leading-[1.8] text-ink-500">
                We stock new equipment and inspected Ex-UK refurbished laptops, so there is a genuine
                option at more than one budget level.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <ul className="border-t border-ink-200">
                {categories.map((category) => (
                  <li key={category.slug} className="border-b border-ink-200">
                    <Link
                      href={`/products?category=${category.slug}`}
                      className="group flex items-baseline justify-between gap-6 py-4"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-[10px] text-ink-300">{category.index}</span>
                        <span className="font-display text-[16px] tracking-[-0.01em] text-ink transition-colors group-hover:text-accent">
                          {category.name}
                        </span>
                      </span>
                      <span className="max-w-[26ch] text-right text-[12.5px] leading-relaxed text-ink-400">
                        {category.blurb}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-white lg:py-24">
        <div className="shell">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="How we work"
              title="Four habits that decide whether a purchase goes well."
            />
          </Reveal>
          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {principles.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 60}>
                <div className="border-t border-white/15 pt-6">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-white/30">
                    0{index + 1}
                  </p>
                  <h3 className="mt-4 font-display text-[19px] font-medium tracking-[-0.01em] text-white">
                    {principle.title}
                  </h3>
                  <p className="mt-3 max-w-[46ch] text-[13.5px] leading-relaxed text-white/50">
                    {principle.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper-50 py-16 lg:py-24">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow">
                <span className="mr-3 inline-block h-px w-6 bg-ink-300 align-middle" />
                Where to find us
              </p>
              <h2 className="mt-5 text-display-md">Come to the counter.</h2>
              <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-ink-500">
                The shop sits inside Revlon Professional Plaza, between Biashara Street and Tubman
                Road in the Central Business District. Walk in to see stock, collect an online order,
                or have a specification checked against what is on the shelf.
              </p>

              <div className="mt-8 flex gap-4 border-t border-ink-200 pt-6">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden="true" />
                <address className="not-italic text-[13.5px] leading-relaxed text-ink-600">
                  {business.address.building}
                  <br />
                  {business.address.street}
                  <br />
                  {business.address.floor}
                  <br />
                  {business.address.locality}, {business.address.country}
                </address>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappLink(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Message the shop
                </a>
                <Link href="/contact" className="btn-ghost">
                  Contact details
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:pl-10">
            <Reveal delay={80}>
              <dl className="border-t border-ink-200">
                {[
                  { label: "Shop hours", value: "Mon–Fri 8:30am–6:00pm · Sat 9:00am–5:00pm · Closed Sunday" },
                  { label: "Payments", value: "Lipa na M-Pesa (till 120534), bank transfer, pay on delivery" },
                  { label: "Delivery", value: "Free in Nairobi CBD · KSh 200–500 metro · courier countrywide" },
                  { label: "Bulk orders", value: "Corporate and institutional supply; instalment arrangements for pre-certified corporate clients" },
                ].map((row) => (
                  <div key={row.label} className="grid gap-1.5 border-b border-ink-200 py-5 sm:grid-cols-[130px_1fr] sm:gap-6">
                    <dt className="text-[11px] uppercase tracking-[0.16em] text-ink-400">{row.label}</dt>
                    <dd className="text-[13.5px] leading-relaxed text-ink-600">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
