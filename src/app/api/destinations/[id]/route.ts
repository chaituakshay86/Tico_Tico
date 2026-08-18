import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Destination ID or slug is required" },
        { status: 400 }
      );
    }

    const destination = await prisma.destination.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
    });

    if (!destination) {
      return NextResponse.json(
        { success: false, error: "Destination not found" },
        { status: 404 }
      );
    }

    // Optionally fetch matching properties in destination region/location
    const propertiesInDestination = await prisma.property.findMany({
      where: {
        OR: [
          { location: { contains: destination.name, mode: "insensitive" } },
          { region: { contains: destination.name, mode: "insensitive" } },
        ],
      },
      select: {
        id: true,
        slug: true,
        title: true,
        heroImage: true,
        pricePerNight: true,
        rating: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          ...destination,
          properties: propertiesInDestination,
        },
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch destination details";
    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 }
    );
  }
}
