import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Chez l'Gros | Bistrot Convivial à Rouen - Cuisine du Marché",
    template: "%s | Chez l'Gros",
  },
  description: "Découvrez Chez l'Gros, un bistrot convivial au cœur de Rouen. Cuisine du marché d'influence lyonnaise, produits frais et accueil chaleureux. Réservez votre table au 42 Rue Vicomté.",
  keywords: [
    "restaurant Rouen",
    "bistrot Rouen",
    "Chez l'Gros",
    "cuisine du marché",
    "cuisine lyonnaise",
    "restaurant centre-ville Rouen",
    "déjeuner Rouen",
    "dîner Rouen",
    "terrasse Rouen",
    "réservation restaurant Rouen",
  ],
  authors: [{ name: "Chez l'Gros" }],
  publisher: "Chez l'Gros",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://chez-lgros.fr"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Chez l'Gros | Bistrot Convivial à Rouen",
    description: "Cuisine du marché d'influence lyonnaise dans un cadre chaleureux avec terrasse. Produits frais, viandes savoureuses et grand choix de vins.",
    url: "https://chez-lgros.fr",
    siteName: "Chez l'Gros",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/images/exterior/facade-night.png",
        width: 1200,
        height: 630,
        alt: "Chez l'Gros - Restaurant bistrot à Rouen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chez l'Gros | Bistrot Convivial à Rouen",
    description: "Cuisine du marché d'influence lyonnaise. Produits frais et accueil chaleureux.",
    images: ["/images/exterior/facade-night.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  category: "restaurant",
};

// JSON-LD Schema for SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Chez l'Gros",
  image: ["/images/exterior/facade-night.png", "/images/interior/restaurant-tables-patio.png"],
  url: "https://chez-lgros.fr",
  telephone: "+33232835723",
  address: {
    "@type": "PostalAddress",
    streetAddress: "42 Rue Vicomté",
    addressLocality: "Rouen",
    postalCode: "76000",
    addressCountry: "FR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 49.4431,
    longitude: 1.0993,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "12:00",
      closes: "14:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "19:30",
      closes: "21:00",
    },
  ],
  priceRange: "€€",
  servesCuisine: ["Française", "Lyonnaise", "Bistrot"],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "127",
  },
  acceptsReservations: true,
  hasMenu: "/menu",
  amenities: ["Terrasse", "Bar", "Wifi", "Parking à proximité"],
  smokingAllowed: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased bg-background text-foreground`}
      >
        <a href="#main-content" className="skip-to-content">
          Aller au contenu principal
        </a>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
