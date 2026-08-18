import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { extractToken, verifyToken } from "@/lib/auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. Authenticate user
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

    const currentUser = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: { id: true, role: true },
    });

    if (!currentUser) {
      return NextResponse.json(
        { success: false, error: "User account not found." },
        { status: 401 }
      );
    }

    const { id } = await params;
    if (!id) {
      return NextResponse.json(
        { success: false, error: "Payment ID is required." },
        { status: 400 }
      );
    }

    // 2. Fetch payment record with associated booking
    const payment = await prisma.payment.findUnique({
      where: { id },
      include: {
        booking: {
          select: {
            id: true,
            bookingReference: true,
            userId: true,
          },
        },
      },
    });

    if (!payment) {
      return NextResponse.json(
        { success: false, error: "Payment record not found." },
        { status: 404 }
      );
    }

    // 3. Authorization check: must own booking or be ADMIN / OWNER
    const isOwner = payment.booking.userId === currentUser.id;
    const isAdmin = currentUser.role === "ADMIN" || currentUser.role === "OWNER";

    if (!isOwner && !isAdmin) {
      return NextResponse.json(
        { success: false, error: "Forbidden. You do not have access to this payment record." },
        { status: 403 }
      );
    }

    // 4. Return non-sensitive payment details
    return NextResponse.json(
      {
        success: true,
        data: {
          id: payment.id,
          bookingId: payment.bookingId,
          bookingReference: payment.booking.bookingReference,
          amount: payment.amount,
          currency: payment.currency,
          method: payment.method,
          status: payment.status,
          transactionRef: payment.transactionRef,
          receiptUrl: payment.receiptUrl,
          createdAt: payment.createdAt,
          updatedAt: payment.updatedAt,
        },
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch payment details";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
