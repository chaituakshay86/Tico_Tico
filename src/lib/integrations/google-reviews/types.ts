import type { GoogleReview, GoogleReviewSummary } from "../types/integrationTypes";

export type { GoogleReview, GoogleReviewSummary };

export interface RawGoogleReviewInput {
  author_name?: string;
  profile_photo_url?: string;
  rating?: number;
  relative_time_description?: string;
  text?: string;
  time?: number;
  review_id?: string;
}

export interface DomainReviewInput {
  id: string;
  rating: number;
  comment: string;
  createdAt: Date | string;
  user?: {
    name?: string | null;
  } | null;
}

export interface MergedReview {
  id: string;
  rating: number;
  comment: string;
  authorName: string;
  source: "INTERNAL" | "GOOGLE";
  createdAt: string;
}

export interface GoogleReviewsConfig {
  apiKey: string;
  placeId: string;
  cacheTtlSeconds: number;
  isConfigured: boolean;
}
