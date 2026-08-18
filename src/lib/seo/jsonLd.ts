import { SITE_URL, SITE_NAME } from "./metadata";

export interface BreadcrumbItem {
  name: string;
  item: string;
}

export interface LodgingBusinessData {
  name: string;
  description: string;
  image?: string;
  address?: string;
  priceRange?: string;
  rating?: number;
  reviewCount?: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Generates Organization & WebSite JSON-LD structured data.
 */
export function generateOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/images/ticotico-logo.png`,
        sameAs: [
          "https://instagram.com/ticoticocostarica",
          "https://facebook.com/ticoticocostarica",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };
}

/**
 * Generates BreadcrumbList JSON-LD structured data.
 */
export function generateBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item.startsWith("http") ? item.item : `${SITE_URL}${item.item}`,
    })),
  };
}

/**
 * Generates LodgingBusiness / Resort JSON-LD structured data from actual available property details.
 */
export function generateLodgingBusinessJsonLd(data: LodgingBusinessData) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: data.name,
    description: data.description,
    url: typeof window !== "undefined" ? window.location.href : SITE_URL,
  };

  if (data.image) schema.image = data.image;
  if (data.priceRange) schema.priceRange = data.priceRange;

  if (data.rating && data.reviewCount && data.reviewCount > 0) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: data.rating,
      reviewCount: data.reviewCount,
    };
  }

  return schema;
}

/**
 * Generates FAQPage JSON-LD structured data ONLY when valid FAQ content is present.
 */
export function generateFaqJsonLd(faqs: FaqItem[]) {
  if (!faqs || faqs.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
