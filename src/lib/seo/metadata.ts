import type { Metadata } from "next";
import { Locale, DEFAULT_LOCALE, getCanonicalPathname } from "@/lib/i18n";
import { CmsSeoMetadata } from "@/lib/cms";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ticoticocostarica.com";
export const SITE_NAME = "TicoTico Costa Rica";

export interface GenerateSeoOptions {
  title?: string;
  description?: string;
  pathname?: string;
  locale?: Locale;
  image?: string;
  cmsSeo?: CmsSeoMetadata | null;
  noIndex?: boolean;
}

const DEFAULT_SEO: Record<Locale, { title: string; description: string }> = {
  en: {
    title: "TicoTico Costa Rica | Ultra-Luxury Vacation Villas & Eco-Reserves",
    description:
      "Experience unexcelled Costa Rican luxury. Private beachfront estates, rainforest sanctuaries, personal concierge, private chefs, and custom eco-adventures.",
  },
  es: {
    title: "TicoTico Costa Rica | Villas de Ultra Lujo y Reservas Ecológicas",
    description:
      "Experimente el lujo inigualable de Costa Rica. Fincas privadas frente al mar, refugios en la selva, concierge privado, chefs y experiencias exclusivas.",
  },
};

/**
 * Generates dynamic, SEO-compliant metadata for Next.js App Router.
 * Supports CMS SEO fallbacks, canonical URLs, localized hreflang, Open Graph, and Twitter Cards.
 */
export function generateSeoMetadata(options: GenerateSeoOptions = {}): Metadata {
  const {
    title: customTitle,
    description: customDescription,
    pathname = "/",
    locale = DEFAULT_LOCALE,
    image = `${SITE_URL}/images/og-default.jpg`,
    cmsSeo,
    noIndex = false,
  } = options;

  const canonicalPath = getCanonicalPathname(pathname);
  const isSpanish = locale === "es";

  // Title resolution priority: CMS -> Custom -> Default
  const title =
    (isSpanish ? cmsSeo?.metaTitleEs || cmsSeo?.metaTitle : cmsSeo?.metaTitle) ||
    customTitle ||
    DEFAULT_SEO[locale].title;

  // Description resolution priority: CMS -> Custom -> Default
  const description =
    (isSpanish ? cmsSeo?.metaDescriptionEs || cmsSeo?.metaDescription : cmsSeo?.metaDescription) ||
    customDescription ||
    DEFAULT_SEO[locale].description;

  // Canonical and localized URLs
  const canonicalUrl = `${SITE_URL}${isSpanish ? "/es" : ""}${canonicalPath === "/" ? "" : canonicalPath}`;
  const enUrl = `${SITE_URL}${canonicalPath === "/" ? "" : canonicalPath}`;
  const esUrl = `${SITE_URL}/es${canonicalPath === "/" ? "" : canonicalPath}`;

  const keywords = cmsSeo?.keywords && cmsSeo.keywords.length > 0
    ? cmsSeo.keywords
    : [
        "Costa Rica Luxury Villas",
        "Papagayo Vacation Rental",
        "Manuel Antonio Luxury Stays",
        "TicoTico Costa Rica",
        "Eco Luxury Resorts",
      ];

  const metadata: Metadata = {
    title,
    description,
    keywords,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: enUrl,
        es: esUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: isSpanish ? "es_CR" : "en_US",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      site: "@TicoTicoCR",
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };

  return metadata;
}
