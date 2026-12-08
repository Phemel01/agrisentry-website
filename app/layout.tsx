import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/content/site";
import { awards } from "@/content/awards";
import { Header } from "@/components/Header";
import { Footer, ReviewBanner } from "@/components/Footer";
import { JsonLd } from "@/components/ui";
import { SITE_URL, absUrl, asset } from "@/lib/urls";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: { default: `${site.name}: affordable farm monitoring for South African farmers`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  icons: {
    icon: [
      { url: asset("/favicon-32.png"), sizes: "32x32", type: "image/png" },
      { url: asset("/icon-192.png"), sizes: "192x192", type: "image/png" },
    ],
    apple: asset("/apple-touch-icon.png"),
  },
  robots: site.reviewMode ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#122d19",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": absUrl("/#organization"),
  name: site.name,
  legalName: site.legalName,
  url: absUrl("/"),
  logo: absUrl("/brand/agrisentry-icon-web.png"),
  description: site.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressRegion: site.location.region,
    addressCountry: "ZA",
  },
  areaServed: "ZA",
  knowsAbout: ["Farm monitoring", "Soil moisture monitoring", "Smallholder agriculture", "Agricultural IoT"],
  sameAs: [site.linkedin],
  award: awards.filter((a) => a.status === "verified").map((a) => `${a.name}: ${a.result}`),
  ...(site.foundedConfirmed ? { foundingDate: String(site.foundedYear) } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <body className="min-h-screen bg-field antialiased">
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-forest px-4 py-3 font-semibold text-field focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to main content
        </a>
        <ReviewBanner />
        <Header />
        <main id="main" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <Footer />
        <JsonLd data={orgJsonLd} />
      </body>
    </html>
  );
}
