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
    const { slug, name, tagline, taglineEs, description, descriptionEs, image, propertiesCount, vibe, vibeEs } = body;

    if (!slug || !name || !tagline || !description || !image || !vibe) {
      return NextResponse.json(
        { success: false, error: "slug, name, tagline, description, image, and vibe are required" },
        { status: 400 }
      );
    }

    const existingSlug = await prisma.destination.findUnique({
      where: { slug: slug.trim() },
    });

    if (existingSlug) {
      return NextResponse.json(
        { success: false, error: "A destination with this slug already exists" },
        { status: 409 }
      );
    }

    const destination = await prisma.destination.create({
      data: {
        slug: slug.trim(),
        name: name.trim(),
        tagline: tagline.trim(),
        taglineEs: taglineEs ? String(taglineEs).trim() : null,
        description: description.trim(),
        descriptionEs: descriptionEs ? String(descriptionEs).trim() : null,
        image: image.trim(),
        propertiesCount: typeof propertiesCount === "number" ? propertiesCount : 0,
        vibe: vibe.trim(),
        vibeEs: vibeEs ? String(vibeEs).trim() : null,
      },
    });

    return NextResponse.json(
      { success: true, message: "Destination created successfully", data: destination },
      { status: 201 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to create destination";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
