import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Analytics from "@/components/Analytics";
import JsonLd from "@/components/JsonLd";
import { QuoteBasketProvider } from "@/components/QuoteBasket";
import { site } from "@/data/site";
import { defaultLocale, localeDir } from "@/lib/i18n/config";
import { t } from "@/lib/i18n";

// Self-hosted variable fonts (no request to Google = faster, cookie-free, GDPR-friendly)
const serif = localFont({
  src: [
    { path: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2", style: "normal" },
    { path: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-italic.woff2", style: "italic" },
  ],
  weight: "100 900",
  variable: "--font-serif",
  display: "swap",
  fallback: ["Georgia", "serif"],
});
const sans = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-sans",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Indian Exporter of Fresh Produce, Spices & Rice`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: ["Indian agri exporter", "basmati rice exporter", "onion exporter India", "pomegranate exporter", "cardamom exporter", "fresh vegetables export", "Tamil Nadu exporter"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    url: site.url,
    title: `${site.name} | Indian Harvests, Delivered to the World`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0F2748",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.legalName,
  alternateName: site.name,
  url: site.url,
  logo: `${site.url}/images/brand/logo-full-dark.png`,
  email: site.contact.email,
  telephone: "+91-9677080602",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.contact.address.street,
    addressLocality: site.contact.address.locality,
    addressRegion: site.contact.address.region,
    postalCode: site.contact.address.postalCode,
    addressCountry: site.contact.address.countryCode,
  },
  founder: { "@type": "Person", name: "Prithivi Raj K" },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-9677080602",
    contactType: "sales",
    email: site.contact.email,
    availableLanguage: ["English", "Tamil"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={defaultLocale} dir={localeDir(defaultLocale)} className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-ivory">
          {t.common.skip}
        </a>
        <QuoteBasketProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppButton />
        </QuoteBasketProvider>
        <JsonLd data={orgJsonLd} />
        <Analytics />
      </body>
    </html>
  );
}
