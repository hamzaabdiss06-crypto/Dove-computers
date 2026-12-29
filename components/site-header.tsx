"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, MessageCircle, Phone, X } from "lucide-react";
import { business, whatsappLink, defaultWhatsappMessage } from "@/lib/business";
import { categories } from "@/lib/products";
import { Logo } from "@/components/brand-mark";
import { cn } from "@/lib/cn";

const navLinks = [
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-500 ease-smooth",
          scrolled || open
            ? "border-b border-ink-100 bg-paper"
            : "border-b border-transparent bg-paper",
        )}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-6">
          <Link href="/" aria-label="Dove Computers — home" className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            <Link
              href="/products"
              className={cn(
                "text-[13.5px] font-medium transition-colors hover:text-accent",
                pathname.startsWith("/products") ? "text-accent" : "text-ink-600",
              )}
            >
              Products
            </Link>
            <div className="group relative">
              <button
                type="button"
                className="flex items-center gap-1 text-[13.5px] font-medium text-ink-600 transition-colors hover:text-accent"
                aria-haspopup="true"
              >
                Categories
                <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" aria-hidden="true" />
              </button>
              <div className="invisible absolute left-1/2 top-full z-50 w-[520px] -translate-x-1/2 pt-4 opacity-0 transition-all duration-300 ease-smooth group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <div className="grid grid-cols-2 gap-x-6 gap-y-1 border border-ink-100 bg-white p-5 shadow-panel">
                  {categories.map((category) => (
                    <Link
                      key={category.slug}
                      href={`/products?category=${category.slug}`}
                      className="flex items-baseline gap-2.5 px-2 py-2 text-[13.5px] text-ink-600 transition-colors hover:text-accent"
                    >
                      <span className="font-mono text-[10px] text-ink-300">{category.index}</span>
                      {category.shortName}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link
              href="/about"
              className={cn(
                "text-[13.5px] font-medium transition-colors hover:text-accent",
                pathname === "/about" ? "text-accent" : "text-ink-600",
              )}
            >
              About
            </Link>
            <Link
              href="/contact"
              className={cn(
                "text-[13.5px] font-medium transition-colors hover:text-accent",
                pathname === "/contact" ? "text-accent" : "text-ink-600",
              )}
            >
              Contact
            </Link>
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={business.phones[0].tel}
              className="flex items-center gap-2 text-[13.5px] font-medium text-ink-600 transition-colors hover:text-accent"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {business.phones[0].display}
            </a>
            <a
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-5 py-2.5 text-[13px]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp us
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center border border-ink-200 text-ink lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile navigation — full panel, deliberately designed rather than shrunk down */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-x-0 top-[72px] z-40 h-[calc(100dvh-72px)] overflow-y-auto border-t border-ink-100 bg-paper lg:hidden"
      >
        <div className="shell flex min-h-full flex-col justify-between py-8">
          <div>
            <nav aria-label="Mobile" className="flex flex-col">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center justify-between border-b border-ink-100 py-5 font-display text-[26px] tracking-[-0.02em] text-ink"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-[10px] text-ink-300">0{index + 1}</span>
                    {link.label}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-ink-300" aria-hidden="true" />
                </Link>
              ))}
            </nav>

            <p className="eyebrow mt-8">Shop by category</p>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/products?category=${category.slug}`}
                  className="text-[13.5px] text-ink-500"
                >
                  {category.shortName}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-10 space-y-3 border-t border-ink-100 pt-6">
            <a href={business.phones[0].tel} className="flex items-center gap-3 text-[15px] font-medium">
              <Phone className="h-4 w-4 text-ink-400" aria-hidden="true" />
              {business.phones[0].display}
            </a>
            <p className="text-[13px] leading-relaxed text-ink-400">
              {business.address.building}, {business.address.street}
              <br />
              {business.address.floor}, Nairobi
            </p>
            <a
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent w-full"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
