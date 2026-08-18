import {
  mapGoogleReviewToDomain,
  mapGoogleReviewSummary,
  mergeInternalAndGoogleReviews,
} from "../googleReviewsMapper";
import { GoogleReviewsAdapter } from "../GoogleReviewsAdapter";
import { InMemoryGoogleReviewsCache } from "../cache";

export interface TestResult {
  name: string;
  passed: boolean;
  error?: string;
}

export async function runGoogleReviewsIntegrationTests(): Promise<{
  allPassed: boolean;
  results: TestResult[];
}> {
  const results: TestResult[] = [];

  function assert(condition: boolean, testName: string, failureDetail?: string) {
    if (condition) {
      results.push({ name: testName, passed: true });
    } else {
      results.push({
        name: testName,
        passed: false,
        error: failureDetail || "Assertion failed",
      });
    }
  }

  // --- Test 1: Review Mapping ---
  try {
    const rawRev = {
      author_name: "  Victoria Sterling  ",
      profile_photo_url: "https://example.com/photo.jpg",
      rating: 5,
      relative_time_description: "2 weeks ago",
      text: "  Exquisite experience at Papagayo Peninsula villa.  ",
      time: 1735000000,
    };

    const domainRev = mapGoogleReviewToDomain(rawRev);
    assert(
      domainRev.authorName === "Victoria Sterling" &&
        domainRev.rating === 5 &&
        domainRev.text === "Exquisite experience at Papagayo Peninsula villa." &&
        domainRev.authorPhotoUrl === "https://example.com/photo.jpg" &&
        Boolean(domainRev.id),
      "Review Mapping: Converts raw input to normalized domain representation"
    );
  } catch (err: unknown) {
    assert(false, "Review Mapping: Converts raw input to normalized domain representation", String(err));
  }

  // --- Test 2: Rating Summary Mapping ---
  try {
    const reviewsList = [
      mapGoogleReviewToDomain({ rating: 5, text: "Great" }, 0),
      mapGoogleReviewToDomain({ rating: 4, text: "Good" }, 1),
      mapGoogleReviewToDomain({ rating: 5, text: "Superb" }, 2),
    ];

    const summary = mapGoogleReviewSummary(reviewsList);
    // (5 + 4 + 5) / 3 = 14 / 3 = 4.666 -> rounded to 4.7
    assert(
      summary.totalReviews === 3 && summary.averageRating === 4.7,
      "Rating Summary: Calculates average rating rounded to 1 decimal place"
    );
  } catch (err: unknown) {
    assert(false, "Rating Summary: Calculates average rating rounded to 1 decimal place", String(err));
  }

  // --- Test 3: Empty Google Response ---
  try {
    const emptySummary = mapGoogleReviewSummary([]);
    assert(
      emptySummary.totalReviews === 0 && emptySummary.averageRating === 5.0,
      "Empty Response: Handles empty review list safely"
    );
  } catch (err: unknown) {
    assert(false, "Empty Response: Handles empty review list safely", String(err));
  }

  // --- Test 4: API Failure Handling ---
  try {
    // Create an unconfigured adapter (no API credentials set)
    const adapter = new GoogleReviewsAdapter();
    const isConfigured = adapter.isConfigured();
    const reviewsRes = await adapter.getReviews();
    const summaryRes = await adapter.getRatingSummary();

    assert(
      isConfigured === false &&
        reviewsRes.success === true &&
        Array.isArray(reviewsRes.data) &&
        reviewsRes.data.length === 0 &&
        summaryRes.success === true &&
        summaryRes.data?.averageRating === 5.0,
      "API Failure / Unconfigured: Safe fallback returns empty list without error"
    );
  } catch (err: unknown) {
    assert(false, "API Failure / Unconfigured: Safe fallback returns empty list without error", String(err));
  }

  // --- Test 5: Invalid Review Data Clamping & Sanitization ---
  try {
    const invalidRaw = {
      author_name: undefined,
      rating: 99, // Out of bounds rating
      text: undefined,
      time: undefined,
    };
    const mapped = mapGoogleReviewToDomain(invalidRaw);

    assert(
      mapped.rating === 5 &&
        mapped.authorName === "Verified Guest" &&
        mapped.text === "" &&
        Boolean(mapped.publishTime),
      "Invalid Data: Clamps out-of-bounds ratings and sanitizes missing text/author"
    );

    const negativeRatingRaw = mapGoogleReviewToDomain({ rating: -10 });
    assert(
      negativeRatingRaw.rating === 1,
      "Invalid Data: Clamps negative rating to minimum 1"
    );
  } catch (err: unknown) {
    assert(false, "Invalid Data: Clamps out-of-bounds ratings and sanitizes missing text/author", String(err));
  }

  // --- Test 6: Duplicate External Review ID Deduplication ---
  try {
    const internalReviews = [
      {
        id: "rev_shared_100",
        rating: 5,
        comment: "Internal comment.",
        createdAt: "2026-10-01T12:00:00Z",
        user: { name: "Internal User" },
      },
    ];

    const googleReviews = [
      mapGoogleReviewToDomain({ review_id: "rev_shared_100", rating: 5, text: "Google comment" }),
      mapGoogleReviewToDomain({ review_id: "rev_google_200", rating: 4, text: "Unique Google review" }),
    ];

    const merged = mergeInternalAndGoogleReviews(internalReviews, googleReviews);

    assert(
      merged.length === 2 &&
        merged[0].id === "rev_shared_100" &&
        merged[0].source === "INTERNAL" &&
        merged[1].id === "rev_google_200" &&
        merged[1].source === "GOOGLE",
      "Duplicate Review ID: Deduplicates external review IDs preserving internal source"
    );
  } catch (err: unknown) {
    assert(false, "Duplicate Review ID: Deduplicates external review IDs preserving internal source", String(err));
  }

  // --- Test 7: Cache Boundary Verification ---
  try {
    const cache = new InMemoryGoogleReviewsCache();
    const testReviews = [mapGoogleReviewToDomain({ rating: 5, text: "Cache test" })];

    cache.set("test_key", testReviews, 3600);
    const cachedData = cache.get("test_key");

    assert(
      cachedData !== null && cachedData.length === 1 && cachedData[0].text === "Cache test",
      "Cache Boundary: Stores and retrieves cached reviews successfully"
    );
  } catch (err: unknown) {
    assert(false, "Cache Boundary: Stores and retrieves cached reviews successfully", String(err));
  }

  const allPassed = results.every((r) => r.passed);
  return { allPassed, results };
}
