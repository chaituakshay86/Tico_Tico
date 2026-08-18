import { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ticoticocostarica.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  // Public indexable routes
  const publicRoutes = [
    "",
    "/properties",
    "/destinations",
    "/experiences",
    "/offers",
    "/about",
    "/blog",
    "/contact",
  ];

  const sitemapEntries: MetadataRoute.Sitemap = [];

  for (const route of publicRoutes) {
    // English route entry
    sitemapEntries.push({
      url: `${SITE_URL}${route}`,
      lastModified,
      changeFrequency: route === "" ? "daily" : "weekly",
      priority: route === "" ? 1.0 : 0.8,
    });

    // Spanish route entry
    sitemapEntries.push({
      url: `${SITE_URL}/es${route}`,
      lastModified,
      changeFrequency: route === "" ? "daily" : "weekly",
      priority: route === "" ? 0.9 : 0.7,
    });
  }

  return sitemapEntries;
}
