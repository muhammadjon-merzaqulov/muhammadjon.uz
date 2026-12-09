import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || PROFILE.siteUrl;
  const lastModified = new Date();

  const portraitImage = `${baseUrl}/images/muhammadjon-merzaqulov.jpeg`;

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [portraitImage, `${baseUrl}/opengraph-image`],
    },
    {
      url: `${baseUrl}/cv`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [portraitImage],
    },
    {
      url: `${baseUrl}/lab`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];
}
