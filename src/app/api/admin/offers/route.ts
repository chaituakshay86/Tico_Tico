import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/rbac";

export async function POST(request: NextRequest) {
  try {
    const auth = await requirePermission(request, "MARKETING_WRITE");
    if (!auth.authorized) {
      return NextResponse.json(
        { success: false, error: auth.error },
        { status: auth.status }
      );
    }

    const body = await request.json();
    const { title, titleEs, discount, description, descriptionEs, validity, validityEs, code, image, minNights, active } = body;

    if (!title || !discount || !description || !validity || !code || !image) {
      return NextResponse.json(
        { success: false, error: "title, discount, description, validity, code, and image are required" },
        { status: 400 }
      );
    }

    const existingCode = await prisma.offer.findUnique({
      where: { code: code.trim() },
    });

    if (existingCode) {
      return NextResponse.json(
        { success: false, error: "An offer with this code already exists" },
        { status: 409 }
      );
    }

    const offer = await prisma.offer.create({
      data: {
        title: title.trim(),
        titleEs: titleEs ? String(titleEs).trim() : null,
        discount: discount.trim(),
        description: description.trim(),
        descriptionEs: descriptionEs ? String(descriptionEs).trim() : null,
        validity: validity.trim(),
        validityEs: validityEs ? String(validityEs).trim() : null,
        code: code.trim().toUpperCase(),
        image: image.trim(),
        minNights: typeof minNights === "number" ? minNights : 1,
        active: active !== undefined ? Boolean(active) : true,
      },
    });

    return NextResponse.json(
      { success: true, message: "Offer created successfully", data: offer },
      { status: 201 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to create offer";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
