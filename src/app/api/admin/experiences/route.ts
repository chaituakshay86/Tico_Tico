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
    const { title, titleEs, category, duration, location, description, descriptionEs, image, pricePerPerson } = body;

    if (!title || !category || !duration || !location || !description || !image || typeof pricePerPerson !== "number") {
      return NextResponse.json(
        { success: false, error: "title, category, duration, location, description, image, and pricePerPerson are required" },
        { status: 400 }
      );
    }

    const experience = await prisma.experience.create({
      data: {
        title: title.trim(),
        titleEs: titleEs ? String(titleEs).trim() : null,
        category: category.trim(),
        duration: duration.trim(),
        location: location.trim(),
        description: description.trim(),
        descriptionEs: descriptionEs ? String(descriptionEs).trim() : null,
        image: image.trim(),
        pricePerPerson,
      },
    });

    return NextResponse.json(
      { success: true, message: "Experience created successfully", data: experience },
      { status: 201 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to create experience";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
