import type { Metadata } from "next";
import { gite } from "@/lib/gite-data";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(gite.siteUrl),
  title: {
    default: `${gite.name} — ${gite.type} à ${gite.location.city}, ${gite.location.department}`,
    template: `%s | ${gite.name}`,
  },
  description: `${gite.name}, ${gite.type.toLowerCase()} à ${gite.location.city}, entre Lac du Gouyre, Châteaux de Bruniquel et Gorges de l'Aveyron. Réservation directe.`,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: gite.name,
    images: ["/images/hero.svg"],
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: { index: true, follow: true },
};

function LodgingBusinessJsonLd() {
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: gite.name,
    description: gite.tagline,
    telephone: gite.contact.phone,
    email: gite.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: gite.location.streetAddress,
      addressLocality: gite.location.city,
      addressRegion: gite.location.region,
      postalCode: gite.location.postalCode,
      addressCountry: gite.location.country,
    },
    url: gite.siteUrl,
  };

  if (gite.location.latitude && gite.location.longitude) {
    jsonLd.geo = {
      "@type": "GeoCoordinates",
      latitude: gite.location.latitude,
      longitude: gite.location.longitude,
    };
  }

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <LodgingBusinessJsonLd />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
