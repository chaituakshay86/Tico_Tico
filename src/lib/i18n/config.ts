export type Locale = "en" | "es";

export const SUPPORTED_LOCALES: Locale[] = ["en", "es"];
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_LABELS: Record<Locale, { label: string; nativeName: string }> = {
  en: { label: "English", nativeName: "English" },
  es: { label: "Spanish", nativeName: "Español" },
};

/**
 * Validates if a given string is a supported locale.
 */
export function isValidLocale(locale: string): locale is Locale {
  return SUPPORTED_LOCALES.includes(locale as Locale);
}

/**
 * Extracts and normalizes locale from a pathname or string.
 * Example: "/es/properties" -> "es"
 * Example: "/properties" -> "en"
 */
export function getLocaleFromPathname(pathname: string): Locale {
  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0];
  if (firstSegment && isValidLocale(firstSegment)) {
    return firstSegment;
  }
  return DEFAULT_LOCALE;
}

/**
 * Strip locale prefix from pathname to get canonical path.
 * Example: "/es/properties" -> "/properties"
 * Example: "/en/destinations" -> "/destinations"
 * Example: "/properties" -> "/properties"
 */
export function getCanonicalPathname(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0 && isValidLocale(segments[0])) {
    segments.shift();
  }
  return "/" + segments.join("/");
}

/**
 * Generates a localized path for a given target locale while preserving page context.
 * Default locale ("en") paths remain clean without prefix or optionally with /en prefix.
 * Spanish ("es") paths get prefixed with /es.
 * Example: switchLocale("/properties", "es") -> "/es/properties"
 * Example: switchLocale("/es/properties", "en") -> "/properties"
 * Example: switchLocale("/es/destinations/papagayo", "en") -> "/destinations/papagayo"
 */
export function generateLocalizedPath(pathname: string, targetLocale: Locale): string {
  const canonicalPath = getCanonicalPathname(pathname);
  if (targetLocale === DEFAULT_LOCALE) {
    return canonicalPath || "/";
  }
  return `/${targetLocale}${canonicalPath === "/" ? "" : canonicalPath}`;
}

/**
 * Helper to generate hreflang metadata object for Next.js Metadata API.
 */
export function generateHreflangMetadata(pathname: string, siteUrl: string = "https://ticoticocostarica.com") {
  const canonicalPath = getCanonicalPathname(pathname);
  
  const enUrl = `${siteUrl}${canonicalPath === "/" ? "" : canonicalPath}`;
  const esUrl = `${siteUrl}/es${canonicalPath === "/" ? "" : canonicalPath}`;

  return {
    alternates: {
      canonical: enUrl,
      languages: {
        en: enUrl,
        es: esUrl,
        "x-default": enUrl,
      },
    },
  };
}
