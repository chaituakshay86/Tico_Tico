import { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ticoticocostarica.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/admin/",
        "/api/admin/",
        "/api/auth/",
        "/api/payments/",
        "/api/bookings/",
        "/api/users/",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
