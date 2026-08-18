// Normalized Google Business Profile Domain Types

export interface BusinessProfile {
  accountId: string;
  accountName: string;
  type: string;
  verificationState: string;
}

export interface BusinessLocation {
  locationId: string;
  locationName: string;
  address?: string;
  primaryPhone?: string;
  websiteUri?: string;
}

export interface ReviewAuthor {
  displayName: string;
  profilePhotoUrl?: string;
  isAnonymous: boolean;
}

export interface ReviewReply {
  comment: string;
  updateTime: string;
}

export interface BusinessReview {
  id: string;
  name: string; // Google resource name (accounts/.../locations/.../reviews/...)
  author: ReviewAuthor;
  rating: number; // 1 to 5
  comment?: string;
  createTime: string;
  updateTime: string;
  reply?: ReviewReply;
}

export interface ReviewSummary {
  averageRating: number;
  totalReviewCount: number;
  ratingBreakdown?: Record<number, number>;
}

export interface GoogleBusinessProfileConfig {
  baseUrl: string;
  clientId?: string;
  clientSecret?: string;
  refreshToken?: string;
  accountId?: string;
  locationId?: string;
  timeoutMs: number;
}
