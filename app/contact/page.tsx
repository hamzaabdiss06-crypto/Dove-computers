import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone, Wallet } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";
import { MapPanel } from "@/components/map-panel";
import { business, defaultWhatsappMessage, fullAddress, whatsappLink } from "@/lib/business";

export const metadata: Metadata = {
  title: "Contact Dove Computers — Nairobi CBD",
  description:
    "Contact Dove Computers at Revlon Professional Plaza, Biashara Street, Nairobi. Call 0726 032 320, message us on WhatsApp, email info@dovecomputers.co.ke or send an enquiry from this page.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Dove Computers",
    description:
      "Phone, WhatsApp, email and shop location for Dove Computers, Revlon Professional Plaza, Nairobi.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-ink-100 bg-paper">
        <div className="shell py-14 lg:py-16">
          <nav aria-label="Breadcrumb" className="text-[12px] text-ink-400">
            <Link href="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <span className="mx-2 text-ink-300" aria-hidden="true">
              /
            </span>
            <span className="text-ink-600">Contact</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h1 className="text-display-lg text-ink">Talk to the shop.</h1>
              <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-ink-500">
                Call, message or walk in. If you are travelling to the CBD, phone ahead and we will
                confirm that the model you want is on the shelf before you set off.
              </p>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-ink-400">Address</p>
              <address className="mt-3 not-italic text-[14px] leading-relaxed text-ink-600">
                {business.address.building}
                <br />
                {business.address.street}
                <br />
                {business.address.floor}
                <br />
                {business.address.locality}, {business.address.country}
              </address>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper py-14 lg:py-20">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="space-y-8">
              <div>
                <p className="eyebrow">Phone &amp; WhatsApp</p>
                <ul className="mt-4 space-y-3">
                  {business.phones.map((phone) => (
                    <li key={phone.tel}>
                      <a
                        href={phone.tel}
                        className="group flex items-baseline justify-between gap-4 border-b border-ink-100 pb-3 transition-colors"
                      >
                        <span className="flex items-center gap-3">
                          <Phone className="h-4 w-4 text-ink-300" aria-hidden="true" />
                          <span className="font-display text-[17px] tracking-[-0.01em] text-ink transition-colors group-hover:text-accent">
                            {phone.display}
                          </span>
                        </span>
                        <span className="text-[11px] uppercase tracking-[0.14em] text-ink-300">
                          {phone.label}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent mt-5 w-full justify-center sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <p className="mt-3 text-[11.5px] text-ink-400">
                  WhatsApp replies during shop hours on {business.whatsapp.display}.
                </p>
              </div>

              <div>
                <p className="eyebrow">Email</p>
                <a
                  href={`mailto:${business.email}`}
                  className="mt-4 flex items-center gap-3 text-[14.5px] text-ink-600 transition-colors hover:text-accent"
                >
                  <Mail className="h-4 w-4 text-ink-300" aria-hidden="true" />
                  {business.email}
                </a>
                <p className="mt-2 text-[11.5px] leading-relaxed text-ink-400">
                  For quotations, purchase orders and warranty follow-ups.
                </p>
              </div>

              <div>
                <p className="eyebrow">Shop hours</p>
                <dl className="mt-4 space-y-2">
                  {business.hours.map((entry) => (
                    <div
                      key={entry.day}
                      className="flex items-baseline justify-between gap-4 border-b border-ink-100 pb-2 text-[13px]"
                    >
                      <dt className="text-ink-500">{entry.day}</dt>
                      <dd className={entry.open ? "text-ink-600" : "text-ink-300"}>{entry.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <p className="eyebrow">Payments accepted</p>
                <ul className="mt-4 space-y-3">
                  {business.payments.map((payment) => (
                    <li key={payment.name} className="flex items-start gap-3">
                      <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-ink-300" aria-hidden="true" />
                      <span className="text-[13.5px] leading-relaxed text-ink-600">
                        <span className="font-medium text-ink">{payment.name}</span>
                        <span className="text-ink-400"> — {payment.detail}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-ink-100 bg-white p-6 sm:p-9">
              <h2 className="text-display-md text-ink">Send an enquiry</h2>
              <p className="mt-3 max-w-[46ch] text-[14px] leading-relaxed text-ink-500">
                Tell us what you need and how to reach you. We reply during shop hours — WhatsApp is
                usually fastest.
              </p>
              <div className="mt-8">
                <EnquiryForm />
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="border border-ink-100 bg-white p-5">
                <Clock className="h-4 w-4 text-ink-300" aria-hidden="true" />
                <p className="mt-3 text-[13px] font-medium text-ink">Same-day dispatch</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-500">
                  {business.delivery.sameDay}.
                </p>
              </div>
              <div className="border border-ink-100 bg-white p-5">
                <MapPin className="h-4 w-4 text-ink-300" aria-hidden="true" />
                <p className="mt-3 text-[13px] font-medium text-ink">Collect in person</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-500">
                  {fullAddress}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-ink-100 bg-paper-50 py-14 lg:py-20">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="eyebrow">
                <span className="mr-3 inline-block h-px w-6 bg-ink-300 align-middle" />
                Find the shop
              </p>
              <h2 className="mt-5 text-display-md text-ink">Biashara Street / Tubman Road.</h2>
              <p className="mt-4 max-w-[38ch] text-[14px] leading-relaxed text-ink-500">
                Revlon Professional Plaza sits between Biashara Street and Tubman Road, in the middle
                of Nairobi&apos;s Central Business District.
              </p>
            </div>
            <div className="lg:col-span-8">
              <MapPanel />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
