import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/rbac";

export async function POST(request: NextRequest) {
  try {
    const auth = await requirePermission(request, "CONTENT_WRITE");
    if (!auth.authorized) {
      return NextResponse.json(
        { success: false, error: auth.error },
        { status: auth.status }
      );
    }

    const body = await request.json();

    const {
      slug,
      title,
      titleEs,
      tagline,
      taglineEs,
      location,
      locationEs,
      region,
      pricePerNight,
      bedrooms,
      bathrooms,
      maxGuests,
      heroImage,
      description,
      descriptionEs,
      featured,
      badge,
      badgeEs,
      hasBeachAccess,
      hasPool,
      hasChef,
      categories,
    } = body;

    // Validate Required Inputs
    if (!slug || typeof slug !== "string" || !title || !location || !region || !heroImage || !description) {
      return NextResponse.json(
        { success: false, error: "slug, title, location, region, heroImage, and description are required" },
        { status: 400 }
      );
    }

    if (
      typeof pricePerNight !== "number" ||
      typeof bedrooms !== "number" ||
      typeof bathrooms !== "number" ||
      typeof maxGuests !== "number"
    ) {
      return NextResponse.json(
        { success: false, error: "pricePerNight, bedrooms, bathrooms, and maxGuests must be numbers" },
        { status: 400 }
      );
    }

    const existingSlug = await prisma.property.findUnique({
      where: { slug: slug.trim() },
    });

    if (existingSlug) {
      return NextResponse.json(
        { success: false, error: "A property with this slug already exists" },
        { status: 409 }
      );
    }

    const newProperty = await prisma.property.create({
      data: {
        slug: slug.trim(),
        title: title.trim(),
        titleEs: titleEs ? String(titleEs).trim() : null,
        tagline: tagline ? String(tagline).trim() : title.trim(),
        taglineEs: taglineEs ? String(taglineEs).trim() : null,
        location: location.trim(),
        locationEs: locationEs ? String(locationEs).trim() : null,
        region: region.trim(),
        pricePerNight,
        bedrooms,
        bathrooms,
        maxGuests,
        heroImage: heroImage.trim(),
        description: description.trim(),
        descriptionEs: descriptionEs ? String(descriptionEs).trim() : null,
        featured: Boolean(featured),
        badge: badge ? String(badge).trim() : null,
        badgeEs: badgeEs ? String(badgeEs).trim() : null,
        hasBeachAccess: Boolean(hasBeachAccess),
        hasPool: Boolean(hasPool),
        hasChef: Boolean(hasChef),
        categories: Array.isArray(categories) ? categories : [],
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Property created successfully",
        data: newProperty,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to create property";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
