import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { GoogleTagManager, GoogleTagManagerNoScript } from "@/components/Analytics";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { business, SITE_URL } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "./" },
  title: {
    default: "Canbec Accounting Services | Accounting & Tax in Greater Montreal",
    template: "%s | Canbec Accounting Services",
  },
  description:
    "Bookkeeping, cloud accounting, personal and corporate tax returns (T1, TP-1, T2, CO-17), GST/HST and QST filing in Vaudreuil-Dorion and Greater Montreal. Book online.",
  openGraph: {
    title: "Canbec Accounting Services",
    description: "Accounting and tax, made simple. Book an appointment online.",
    type: "website",
    locale: "en_CA",
    url: SITE_URL,
    siteName: "Canbec Accounting Services",
  },
};

export const viewport: Viewport = {
  themeColor: "#fbfbfd",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: business.legalName,
  url: SITE_URL,
  telephone: business.phone,
  email: business.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressLocality: business.address.city,
    addressRegion: business.address.region,
    postalCode: business.address.postal,
    addressCountry: "CA",
  },
  openingHours: "Mo-Fr 09:00-18:00",
  sameAs: [business.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={inter.variable}>
      <body className="min-h-dvh font-sans">
        <GoogleTagManagerNoScript />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:shadow">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <GoogleTagManager />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
