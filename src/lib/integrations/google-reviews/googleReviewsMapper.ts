import type { GoogleReview, GoogleReviewSummary } from "../types/integrationTypes";
import type { RawGoogleReviewInput, DomainReviewInput, MergedReview } from "./types";

export function mapGoogleReviewToDomain(
  raw: RawGoogleReviewInput,
  index = 0
): GoogleReview {
  const ratingVal = typeof raw.rating === "number" && !isNaN(raw.rating) ? raw.rating : 5;
  const clampedRating = Math.min(5, Math.max(1, ratingVal));

  const rawTime = typeof raw.time === "number" && !isNaN(raw.time) ? raw.time : Math.floor(Date.now() / 1000);
  const publishTime = new Date(rawTime * 1000).toISOString();

  const id = raw.review_id ? String(raw.review_id) : `goog_rev_${rawTime}_${index}`;

  return {
    id,
    authorName: raw.author_name ? String(raw.author_name).trim() : "Verified Guest",
    authorPhotoUrl: raw.profile_photo_url ? String(raw.profile_photo_url) : undefined,
    rating: clampedRating,
    relativeTimeDescription: raw.relative_time_description ? String(raw.relative_time_description) : "Recently",
    text: raw.text ? String(raw.text).trim() : "",
    publishTime,
  };
}

export function mapGoogleReviewSummary(
  reviews: GoogleReview[]
): GoogleReviewSummary {
  if (!reviews || !Array.isArray(reviews) || reviews.length === 0) {
    return {
      averageRating: 5.0,
      totalReviews: 0,
      reviews: [],
    };
  }

  const totalRating = reviews.reduce((sum, r) => {
    const val = typeof r.rating === "number" ? r.rating : 5;
    return sum + Math.min(5, Math.max(1, val));
  }, 0);

  const averageRating = Math.round((totalRating / reviews.length) * 10) / 10;

  return {
    averageRating,
    totalReviews: reviews.length,
    reviews,
  };
}

export function mergeInternalAndGoogleReviews(
  internalReviews: DomainReviewInput[],
  googleReviews: GoogleReview[]
): MergedReview[] {
  const seenIds = new Set<string>();
  const merged: MergedReview[] = [];

  // 1. Process Internal Database Reviews
  if (Array.isArray(internalReviews)) {
    for (const ir of internalReviews) {
      if (ir && ir.id && !seenIds.has(ir.id)) {
        seenIds.add(ir.id);
        const ratingVal = typeof ir.rating === "number" ? Math.min(5, Math.max(1, ir.rating)) : 5;
        merged.push({
          id: ir.id,
          rating: ratingVal,
          comment: ir.comment ? ir.comment.trim() : "",
          authorName: ir.user?.name ? ir.user.name.trim() : "Anonymous Guest",
          source: "INTERNAL",
          createdAt: ir.createdAt ? new Date(ir.createdAt).toISOString() : new Date().toISOString(),
        });
      }
    }
  }

  // 2. Process Google Business Profile Reviews (deduplicate external review IDs)
  if (Array.isArray(googleReviews)) {
    for (const gr of googleReviews) {
      if (gr && gr.id && !seenIds.has(gr.id)) {
        seenIds.add(gr.id);
        const ratingVal = typeof gr.rating === "number" ? Math.min(5, Math.max(1, gr.rating)) : 5;
        merged.push({
          id: gr.id,
          rating: ratingVal,
          comment: gr.text ? gr.text.trim() : "",
          authorName: gr.authorName ? gr.authorName.trim() : "Verified Guest",
          source: "GOOGLE",
          createdAt: gr.publishTime || new Date().toISOString(),
        });
      }
    }
  }

  return merged;
}
