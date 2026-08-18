import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { extractToken, verifyToken } from "@/lib/auth";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Notification ID is required" },
        { status: 400 }
      );
    }

    const token = extractToken(request);

    if (!token) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access. Authentication required." },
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

    const notification = await prisma.notification.findFirst({
      where: {
        id,
        userId: payload.userId,
      },
    });

    if (!notification) {
      return NextResponse.json(
        { success: false, error: "Notification not found or access denied" },
        { status: 404 }
      );
    }

    const updatedNotification = await prisma.notification.update({
      where: { id },
      data: {
        read: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Notification marked as read",
        data: updatedNotification,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to update notification";
    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 }
    );
  }
}
