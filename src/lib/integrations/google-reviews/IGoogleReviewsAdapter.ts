import type {
  IntegrationResponse,
  GoogleReview,
  GoogleReviewSummary,
} from "../types/integrationTypes";

export interface IGoogleReviewsAdapter {
  isConfigured(): boolean;
  getMissingVariables(): string[];
  getReviews(placeId?: string): Promise<IntegrationResponse<GoogleReview[]>>;
  getRatingSummary(placeId?: string): Promise<IntegrationResponse<GoogleReviewSummary>>;
}
