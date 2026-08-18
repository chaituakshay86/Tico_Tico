import { GoogleBusinessProfileClient } from "./client";
import {
  BusinessProfile,
  BusinessLocation,
  BusinessReview,
  ReviewSummary,
} from "./types";
import { GoogleBusinessProfileValidationError } from "./errors";

export interface IGoogleBusinessProfileAdapter {
  isConfigured(): boolean;
  getMissingVariables(): string[];
  getBusinessProfile(): Promise<BusinessProfile | null>;
  getLocations(): Promise<BusinessLocation[]>;
  getReviews(): Promise<BusinessReview[]>;
  getReviewById(reviewId: string): Promise<BusinessReview | null>;
  replyToReview(reviewId: string, replyComment: string): Promise<BusinessReview>;
  getReviewSummary(): Promise<ReviewSummary>;
}

// In-Memory Review Cache Abstraction Layer
interface CachedReviewsStore {
  data: BusinessReview[];
  summary: ReviewSummary;
  lastFetchedAt: number;
}

export class GoogleBusinessProfileAdapter implements IGoogleBusinessProfileAdapter {
  private client: GoogleBusinessProfileClient;
  private cache: CachedReviewsStore | null = null;
  private cacheTtlMs: number = 300000; // 5 minute TTL

  constructor(client: GoogleBusinessProfileClient = new GoogleBusinessProfileClient()) {
    this.client = client;
  }

  public isConfigured(): boolean {
    return this.client.isConfigured();
  }

  public getMissingVariables(): string[] {
    return this.client.getMissingConfigVariables();
  }

  public async getBusinessProfile(): Promise<BusinessProfile | null> {
    if (!this.isConfigured()) return null;
    return this.client.request<BusinessProfile>("/accounts/me");
  }

  public async getLocations(): Promise<BusinessLocation[]> {
    if (!this.isConfigured()) return [];
    return this.client.request<BusinessLocation[]>("/locations");
  }

  public async getReviews(): Promise<BusinessReview[]> {
    if (!this.isConfigured()) {
      return this.cache ? this.cache.data : [];
    }

    // Check cache freshness
    const now = Date.now();
    if (this.cache && now - this.cache.lastFetchedAt < this.cacheTtlMs) {
      return this.cache.data;
    }

    const reviews = await this.client.request<BusinessReview[]>("/reviews");
    
    // Calculate rating summary dynamically from actual fetched reviews
    let totalScore = 0;
    const ratingBreakdown: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    reviews.forEach((r) => {
      totalScore += r.rating;
      if (r.rating >= 1 && r.rating <= 5) {
        ratingBreakdown[r.rating] = (ratingBreakdown[r.rating] || 0) + 1;
      }
    });

    const summary: ReviewSummary = {
      averageRating: reviews.length > 0 ? parseFloat((totalScore / reviews.length).toFixed(2)) : 0,
      totalReviewCount: reviews.length,
      ratingBreakdown,
    };

    // Store in cache
    this.cache = {
      data: reviews,
      summary,
      lastFetchedAt: now,
    };

    return reviews;
  }

  public async getReviewById(reviewId: string): Promise<BusinessReview | null> {
    if (!this.isConfigured() || !reviewId) return null;
    return this.client.request<BusinessReview>(`/reviews/${encodeURIComponent(reviewId)}`);
  }

  public async replyToReview(reviewId: string, replyComment: string): Promise<BusinessReview> {
    if (!replyComment || !replyComment.trim()) {
      throw new GoogleBusinessProfileValidationError("Reply comment text cannot be empty.");
    }
    return this.client.request<BusinessReview>(`/reviews/${encodeURIComponent(reviewId)}/reply`, {
      method: "PUT",
      body: { comment: replyComment.trim() },
    });
  }

  public async getReviewSummary(): Promise<ReviewSummary> {
    if (!this.isConfigured()) {
      return this.cache ? this.cache.summary : { averageRating: 0, totalReviewCount: 0 };
    }
    await this.getReviews();
    return this.cache?.summary || { averageRating: 0, totalReviewCount: 0 };
  }
}
