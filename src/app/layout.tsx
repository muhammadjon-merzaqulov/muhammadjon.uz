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
    "Merzaqulov Muhammadjon",
    "Мухаммаджон Мерзакулов",
    "muhammadjon.uz",
    "demo.muhammadjon.uz",
    "powerbi.muhammadjon.uz",
    "Middle Software Engineer Tashkent",
    "Software Engineer Uzbekistan",
    "Django PostgreSQL Engineer",
    "Data Analyst Uzbekistan",
    "AI ML Specialist Tashkent",
    "MUCTR Tashkent",
    "PDP University",
    "Nazarbayev University",
    "Power BI Developer Uzbekistan",
  ],
  authors: [{ name: PROFILE.fullName, url: siteUrl }],
  creator: PROFILE.fullName,
  publisher: PROFILE.fullName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    firstName: "Muhammadjon",
    lastName: "Merzaqulov",
    username: "muhammadjon-merzaqulov",
    locale: "en_US",
    alternateLocale: ["uz_UZ", "ru_RU"],
    url: siteUrl,
    siteName: "Muhammadjon Merzaqulov — muhammadjon.uz",
    title:
      "Muhammadjon Merzaqulov — Middle Software Engineer · Data Analyst & AI/ML Specialist",
    description:
      "Production Django/PostgreSQL platforms, automated HEMIS–FaceID ETL pipelines, Power BI analytics, and reproducible Machine Learning laboratories.",
    images: [
      {
        url: `${siteUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Muhammadjon Merzaqulov — Middle Software Engineer, Data Analyst & AI/ML Specialist",
      },
      {
        url: `${siteUrl}/images/muhammadjon-merzaqulov.jpeg`,
        width: 800,
        height: 800,
        alt: "Muhammadjon Merzaqulov — Middle Software Engineer & Data Analyst in Tashkent",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Muhammadjon Merzaqulov — Software Engineer · Data Analyst & AI/ML Specialist",
    description:
      "Explore production backend systems, interactive SVG architectures, A4 CV, and live ML sandboxes at muhammadjon.uz.",
    images: [`${siteUrl}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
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

const portraitUrl = `${siteUrl}/images/muhammadjon-merzaqulov.jpeg`;

const structuredDataGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Muhammadjon Merzaqulov — muhammadjon.uz",
      description:
        "Personal portfolio, interactive A4 CV, and live AI/ML laboratory of Muhammadjon Merzaqulov.",
      publisher: { "@id": `${siteUrl}/#person` },
      inLanguage: ["en", "uz", "ru"],
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: "Muhammadjon Merzaqulov — Middle Software Engineer · Data Analyst & AI/ML Specialist",
      mainEntity: { "@id": `${siteUrl}/#person` },
      primaryImageOfPage: { "@id": `${siteUrl}/#portrait` },
    },
    {
      "@type": "ImageObject",
      "@id": `${siteUrl}/#portrait`,
      url: portraitUrl,
      contentUrl: portraitUrl,
      caption:
        "Muhammadjon Merzaqulov — Middle Software Engineer, Data Analyst & AI/ML Specialist in Tashkent",
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: PROFILE.fullName,
      alternateName: [
        "Merzaqulov Muhammadjon",
        "Мухаммаджон Мерзакулов",
        "merzaqulov1",
      ],
      url: siteUrl,
      image: { "@id": `${siteUrl}/#portrait` },
      email: PROFILE.primaryEmail,
      jobTitle: "Middle Software Engineer · Data Analyst & AI/ML Specialist",
      description:
        "Middle Software Engineer at MUCTR Tashkent, Data Analytics student at PDP University, and former Computer Science exchange student at Nazarbayev University specializing in Django, PostgreSQL, Python ETL, Power BI, and Machine Learning.",
      nationality: {
        "@type": "Country",
        name: "Uzbekistan",
      },
      knowsAbout: [
        "Python",
        "Django",
        "PostgreSQL",
        "Data Analytics",
        "Machine Learning",
        "Power BI",
        "ETL Pipelines",
        "Docker",
        "Natural Language Processing",
        "Computer Vision",
      ],
      worksFor: {
        "@type": "CollegeOrUniversity",
        name: "Mendeleyev University of Chemical Technology of Russia (Tashkent Branch)",
        url: "https://muctr.uz",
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
        {
          "@type": "EducationalOrganization",
          name: "Qwasar Silicon Valley",
        },
        {
          "@type": "EducationalOrganization",
          name: "Mohirdev",
        },
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Tashkent",
        addressCountry: "UZ",
      },
      sameAs: [
        PROFILE.githubUrl,
        PROFILE.linkedinUrl,
        PROFILE.telegramUrl,
        PROFILE.powerBiUrl,
        PROFILE.demoLabUrl,
      ],
    },
  ],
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
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataGraph),
          }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
