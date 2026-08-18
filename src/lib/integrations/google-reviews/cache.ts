import type { GoogleReview } from "../types/integrationTypes";

/**
 * Cache Boundary Contract for Google Business Profile Reviews
 *
 * Designed to isolate the application from external Google Places API rate limits.
 * Future distributed caching adapters (e.g., Redis, Cloudflare KV, AWS ElastiCache)
 * can implement this interface without modifying domain or UI components.
 */

export interface IGoogleReviewsCache {
  get(key: string): GoogleReview[] | null;
  set(key: string, reviews: GoogleReview[], ttlSeconds: number): void;
  clear(): void;
}

interface CacheEntry {
  reviews: GoogleReview[];
  expiresAt: number;
}

export class InMemoryGoogleReviewsCache implements IGoogleReviewsCache {
  private cacheStore = new Map<string, CacheEntry>();

  public get(key: string): GoogleReview[] | null {
    const entry = this.cacheStore.get(key);
    if (!entry) return null;

    if (Date.now() > entry.expiresAt) {
      this.cacheStore.delete(key);
      return null;
    }

    return entry.reviews;
  }

  public set(key: string, reviews: GoogleReview[], ttlSeconds: number): void {
    const expiresAt = Date.now() + Math.max(1, ttlSeconds) * 1000;
    this.cacheStore.set(key, { reviews, expiresAt });
  }

  public clear(): void {
    this.cacheStore.clear();
  }
}

export const googleReviewsCache: IGoogleReviewsCache = new InMemoryGoogleReviewsCache();
