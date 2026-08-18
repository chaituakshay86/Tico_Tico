import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const featured = searchParams.get("featured");
    const category = searchParams.get("category");
    const region = searchParams.get("region");

    const where: Record<string, unknown> = {};

    if (featured === "true") {
      where.featured = true;
    }

    if (region) {
      where.region = region;
    }

    if (category) {
      where.categories = {
        has: category,
      };
    }

    const properties = await prisma.property.findMany({
      where,
      include: {
        images: {
          orderBy: { order: "asc" },
        },
        amenities: true,
        reviews: {
          select: {
            id: true,
            rating: true,
            comment: true,
            createdAt: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(
      {
        success: true,
        count: properties.length,
        data: properties,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch properties";
    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 }
    );
  }
}
