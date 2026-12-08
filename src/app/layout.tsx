import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "@/components/Providers";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "cyrillic-ext"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || PROFILE.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Muhammadjon Merzaqulov — Middle Software Engineer · Data Analyst & AI/ML Specialist",
    template: "%s · Muhammadjon Merzaqulov",
  },
  description:
    "Personal portfolio and engineering hub of Muhammadjon Merzaqulov (Tashkent): Django/PostgreSQL production portals, HEMIS–FaceID biometric ETL pipelines, Star Schema Data Warehousing, Power BI analytics, and applied Machine Learning.",
  keywords: [
    "Muhammadjon Merzaqulov",
    "muhammadjon.uz",
    "Software Engineer Tashkent",
    "Django PostgreSQL Engineer",
    "Data Analyst Uzbekistan",
    "AI ML Specialist",
    "MUCTR Tashkent",
    "Power BI Developer",
  ],
  authors: [{ name: PROFILE.fullName, url: siteUrl }],
  creator: PROFILE.fullName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["uz_UZ", "ru_RU"],
    url: siteUrl,
    siteName: "Muhammadjon Merzaqulov — muhammadjon.uz",
    title:
      "Muhammadjon Merzaqulov — Middle Software Engineer · Data Analyst & AI/ML Specialist",
    description:
      "Production Django/PostgreSQL platforms, automated HEMIS–FaceID ETL pipelines, Power BI analytics, and reproducible Machine Learning laboratories.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Muhammadjon Merzaqulov — Software Engineer · Data Analyst & AI/ML Specialist",
    description:
      "Explore production backend systems, interactive SVG architectures, A4 CV, and live ML sandboxes at muhammadjon.uz.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0A0D12" },
    { media: "(prefers-color-scheme: light)", color: "#F4F3EE" },
  ],
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.fullName,
  url: siteUrl,
  image: `${siteUrl}/images/avatar.jpeg`,
  email: PROFILE.primaryEmail,
  telephone: PROFILE.phone,
  jobTitle: "Middle Software Engineer · Data Analyst & AI/ML Specialist",
  worksFor: {
    "@type": "CollegeOrUniversity",
    name: "Mendeleyev University of Chemical Technology of Russia (Tashkent Branch)",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "PDP University",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Nazarbayev University",
    },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Tashkent",
    addressCountry: "UZ",
  },
  sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl, PROFILE.telegramUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
