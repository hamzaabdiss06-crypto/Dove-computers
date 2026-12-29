import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { business, whatsappLink, defaultWhatsappMessage } from "@/lib/business";
import { categories } from "@/lib/products";
import { BrandMark } from "@/components/brand-mark";

const socials = [
  { label: "Facebook", href: business.social.facebook },
  { label: "Instagram", href: business.social.instagram },
  { label: "X / Twitter", href: business.social.twitter },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="shell grid gap-12 py-16 md:grid-cols-12 md:gap-8 md:py-20">
        <div className="md:col-span-4">
          <div className="flex items-center gap-2.5">
            <BrandMark className="h-8 w-8 text-white" />
            <div className="leading-none">
              <p className="font-display text-[17px] font-semibold tracking-[-0.02em]">Dove Computers</p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.28em] text-white/40">Nairobi · Kenya</p>
            </div>
          </div>
          <p className="mt-6 max-w-[34ch] text-[14px] leading-relaxed text-white/55">
            Computers, laptops, printers, networking and accessories — supplied from our shop in
            Nairobi&apos;s Central Business District and delivered across Kenya.
          </p>
          <a
            href={whatsappLink(defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-light mt-7 px-5 py-2.5 text-[13px]"
          >
            Chat on WhatsApp
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="md:col-span-3">
          <p className="text-[10px] uppercase tracking-[0.24em] text-white/35">Shop</p>
          <ul className="mt-5 grid grid-cols-1 gap-y-2.5 sm:grid-cols-2 md:grid-cols-1">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/products?category=${category.slug}`}
                  className="text-[13.5px] text-white/60 transition-colors hover:text-white"
                >
                  {category.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="text-[10px] uppercase tracking-[0.24em] text-white/35">Company</p>
          <ul className="mt-5 space-y-2.5">
            <li>
              <Link href="/products" className="text-[13.5px] text-white/60 transition-colors hover:text-white">
                All products
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-[13.5px] text-white/60 transition-colors hover:text-white">
                About us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-[13.5px] text-white/60 transition-colors hover:text-white">
                Contact
              </Link>
            </li>
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13.5px] text-white/60 transition-colors hover:text-white"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="text-[10px] uppercase tracking-[0.24em] text-white/35">Visit the shop</p>
          <ul className="mt-5 space-y-4 text-[13.5px] text-white/60">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/35" aria-hidden="true" />
              <span>
                {business.address.building}
                <br />
                {business.address.street}
                <br />
                {business.address.floor}
                <br />
                {business.address.locality}, {business.address.country}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-white/35" aria-hidden="true" />
              <span className="flex flex-col gap-1">
                {business.phones.map((phone) => (
                  <a key={phone.tel} href={phone.tel} className="transition-colors hover:text-white">
                    {phone.display}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-white/35" aria-hidden="true" />
              <a href={`mailto:${business.email}`} className="break-all transition-colors hover:text-white">
                {business.email}
              </a>
            </li>
          </ul>
          <p className="mt-5 text-[12.5px] leading-relaxed text-white/35">
            Mon–Fri 8:30am–6:00pm · Sat 9:00am–5:00pm
            <br />
            Closed Sunday
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-3 py-6 text-[12px] text-white/35 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Dove Computers &amp; Accessories. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Lipa na M-Pesa · Till 120534</span>
            <span aria-hidden="true" className="hidden md:inline">
              ·
            </span>
            <span>Prices in Kenyan Shillings</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
