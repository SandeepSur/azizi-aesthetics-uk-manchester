import type { Metadata } from "next";
import { Gloock, Outfit, Sacramento } from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";

const gloock = Gloock({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gloock",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const sacramento = Sacramento({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-sacramento",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Azizi Aesthetics & Laser | Private Skin, Laser & Lash Clinic in Manchester",
  description:
    "Private 1:1 skin, laser hair removal and lash clinic in Manchester, run by Adibah. Early morning, late night and weekend appointments.",
  icons: {
    icon: "/images/azizi%20logo.jpg",
  },
  openGraph: {
    title:
      "Azizi Aesthetics & Laser | Private Skin, Laser & Lash Clinic in Manchester",
    description:
      "Private 1:1 skin, laser hair removal and lash clinic in Manchester, run by Adibah. Early morning, late night and weekend appointments.",
    locale: "en_GB",
    type: "website",
  },
};

const beautySalonSchema = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: SITE.legalName,
  description: SITE.tagline,
  telephone: SITE.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    ...(SITE.showFullAddress
      ? {
          streetAddress: SITE.address.fullStreet,
          postalCode: SITE.address.fullPostcode,
        }
      : {
          streetAddress: SITE.address.areaStreet,
          postalCode: SITE.address.areaPostcode,
        }),
    addressLocality: SITE.address.city,
    addressCountry: "GB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${gloock.variable} ${outfit.variable} ${sacramento.variable}`}
    >
      <body className="min-h-screen bg-cream text-ink antialiased pb-16 md:pb-0">
        <ScrollProgressBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(beautySalonSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
