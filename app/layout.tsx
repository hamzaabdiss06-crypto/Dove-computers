import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { business, siteUrl } from "@/lib/business";
import { baseKeywords, localBusinessSchema, websiteSchema } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const display = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dove Computers | Computers, Laptops & Accessories in Nairobi, Kenya",
    template: "%s | Dove Computers",
  },
  description:
    "Dove Computers is a computer shop in Nairobi's CBD stocking laptops, desktops, monitors, printers, networking equipment and accessories, with delivery across Kenya. Call 0726 032 320.",
  keywords: baseKeywords,
  applicationName: business.name,
  authors: [{ name: business.name, url: siteUrl }],
  creator: business.name,
  publisher: business.name,
  alternates: { canonical: "/" },
  category: "shopping",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    siteName: business.name,
    locale: "en_KE",
    url: siteUrl,
    title: "Dove Computers | Computers, Laptops & Accessories in Nairobi",
    description:
      "Laptops, desktops, monitors, printers, networking and accessories from Dove Computers at Revlon Professional Plaza, Nairobi. Delivery countrywide.",
    images: [
      {
        url: "/images/og/dove-computers.jpg",
        width: 1200,
        height: 630,
        alt: "Dove Computers — computers, laptops and technology essentials in Nairobi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@dovecomputerske",
    creator: "@dovecomputerske",
    title: "Dove Computers | Computers & Laptops in Nairobi",
    description:
      "Computers, laptops and technology essentials from Dove Computers, Nairobi. Delivery across Kenya.",
    images: ["/images/og/dove-computers.jpg"],
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg" }],
  },
  formatDetection: { telephone: true, address: true, email: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f4" },
    { media: "(prefers-color-scheme: dark)", color: "#111417" },
  ],
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE" className={`${inter.variable} ${display.variable}`}>
      <body className="min-h-dvh bg-paper font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>

        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <WhatsAppButton />

        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([localBusinessSchema(), websiteSchema()]),
          }}
        />
      </body>
    </html>
  );
}
