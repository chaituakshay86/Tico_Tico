import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { extractToken, verifyToken } from "@/lib/auth";
import { enforceRateLimit } from "@/lib/rateLimit";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Property ID or slug is required" },
        { status: 400 }
      );
    }

    const property = await prisma.property.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
      select: { id: true },
    });

    if (!property) {
      return NextResponse.json(
        { success: false, error: "Property not found" },
        { status: 404 }
      );
    }

    const reviews = await prisma.review.findMany({
      where: {
        propertyId: property.id,
      },
      select: {
        id: true,
        rating: true,
        comment: true,
        createdAt: true,
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(
      {
        success: true,
        count: reviews.length,
        data: reviews,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch reviews";
    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const rateLimitRes = await enforceRateLimit(request, "reviews:create", 5, 60);
    if (rateLimitRes) return rateLimitRes;

    const { id } = await params;

    // 1. Authentication Check
    const token = extractToken(request);
    if (!token) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access. Authentication required to post a review." },
        { status: 401 }
      );
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { success: false, error: "Invalid or expired session token." },
        { status: 401 }
      );
    }

    // 2. Parse & Validate Input
    const body = await request.json();
    const { rating, comment } = body;

    const numericRating = Number(rating);
    if (isNaN(numericRating) || numericRating < 1 || numericRating > 5) {
      return NextResponse.json(
        { success: false, error: "Rating must be a number between 1 and 5" },
        { status: 400 }
      );
    }

    if (!comment || typeof comment !== "string" || comment.trim().length < 3) {
      return NextResponse.json(
        { success: false, error: "Comment text must be at least 3 characters long" },
        { status: 400 }
      );
    }

    // 3. Property Existence Check
    const property = await prisma.property.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
    });

    if (!property) {
      return NextResponse.json(
        { success: false, error: "Property not found" },
        { status: 404 }
      );
    }

    // 4. Store Review in Database
    const review = await prisma.review.create({
      data: {
        rating: numericRating,
        comment: comment.trim(),
        propertyId: property.id,
        userId: payload.userId,
      },
      select: {
        id: true,
        rating: true,
        comment: true,
        createdAt: true,
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    // 5. Recalculate and update property average rating & count
    const allPropertyReviews = await prisma.review.findMany({
      where: { propertyId: property.id },
      select: { rating: true },
    });

    const reviewsCount = allPropertyReviews.length;
    const ratingAvg =
      reviewsCount > 0
        ? parseFloat(
            (
              allPropertyReviews.reduce((sum: number, r: any) => sum + r.rating, 0) /
              reviewsCount
            ).toFixed(1)
          )
        : 5.0;

    await prisma.property.update({
      where: { id: property.id },
      data: {
        rating: ratingAvg,
        reviewsCount,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Review submitted successfully",
        data: review,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to submit review";
    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 }
    );
  }
}
