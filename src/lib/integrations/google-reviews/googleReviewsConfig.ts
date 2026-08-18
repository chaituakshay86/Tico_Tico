import type { GoogleReviewsConfig } from "./types";

export function getGoogleReviewsConfig(): GoogleReviewsConfig {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY || "";
  const placeId = process.env.GOOGLE_BUSINESS_PLACE_ID || "";
  const cacheTtlSeconds = Number(process.env.GOOGLE_REVIEWS_CACHE_TTL) || 3600; // Default 1 hour

  return {
    apiKey,
    placeId,
    cacheTtlSeconds,
    isConfigured: Boolean(apiKey && placeId),
  };
}
