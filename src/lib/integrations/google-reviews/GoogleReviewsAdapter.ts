import type { IGoogleReviewsAdapter } from "./IGoogleReviewsAdapter";
import { getGoogleReviewsConfig } from "./googleReviewsConfig";
import {
  mapGoogleReviewToDomain,
  mapGoogleReviewSummary,
} from "./googleReviewsMapper";
import { InMemoryGoogleReviewsCache, IGoogleReviewsCache } from "./cache";
import type {
  IntegrationResponse,
  GoogleReview,
  GoogleReviewSummary,
} from "../types/integrationTypes";
import type { RawGoogleReviewInput } from "./types";

export class GoogleReviewsAdapter implements IGoogleReviewsAdapter {
  private cache: IGoogleReviewsCache;

  constructor(cache: IGoogleReviewsCache = new InMemoryGoogleReviewsCache()) {
    this.cache = cache;
  }

  public isConfigured(): boolean {
    const config = getGoogleReviewsConfig();
    return config.isConfigured;
  }

  public getMissingVariables(): string[] {
    const missing: string[] = [];
    if (!process.env.GOOGLE_PLACES_API_KEY) missing.push("GOOGLE_PLACES_API_KEY");
    if (!process.env.GOOGLE_BUSINESS_PLACE_ID) missing.push("GOOGLE_BUSINESS_PLACE_ID");
    return missing;
  }

  public async getReviews(
    placeId?: string
  ): Promise<IntegrationResponse<GoogleReview[]>> {
    try {
      const config = getGoogleReviewsConfig();
      const targetPlaceId = placeId || config.placeId || "default_place";
      const cacheKey = `google_reviews_${targetPlaceId}`;

      // 1. Check Cache Boundary
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return {
          success: true,
          data: cached,
          statusCode: 200,
        };
      }

      // 2. Return empty safe fallback if API is unconfigured
      if (!this.isConfigured()) {
        return {
          success: true,
          data: [],
          statusCode: 200,
        };
      }

      // 3. Placeholder for production fetch to Google Places API
      // When live credentials are added, server-to-server fetch will be placed here.
      const rawReviews: RawGoogleReviewInput[] = [];

      const reviews = rawReviews.map((r, i) => mapGoogleReviewToDomain(r, i));

      // Cache results with configured TTL
      this.cache.set(cacheKey, reviews, config.cacheTtlSeconds);

      return {
        success: true,
        data: reviews,
        statusCode: 200,
      };
    } catch {
      // Safe fallback on Google Places API failure: return empty list without crashing UI
      return {
        success: false,
        error: "Unable to retrieve Google Business Profile reviews.",
        data: [],
        statusCode: 503,
      };
    }
  }

  public async getRatingSummary(
    placeId?: string
  ): Promise<IntegrationResponse<GoogleReviewSummary>> {
    try {
      const reviewsRes = await this.getReviews(placeId);
      const reviews = reviewsRes.data || [];

      const summary = mapGoogleReviewSummary(reviews);
      return {
        success: true,
        data: summary,
        statusCode: 200,
      };
    } catch {
      return {
        success: false,
        error: "Failed to calculate rating summary.",
        data: {
          averageRating: 5.0,
          totalReviews: 0,
          reviews: [],
        },
        statusCode: 500,
      };
    }
  }
}

export const googleReviewsAdapter: IGoogleReviewsAdapter = new GoogleReviewsAdapter();
