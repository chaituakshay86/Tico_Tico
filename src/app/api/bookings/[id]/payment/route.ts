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
        { success: false, error: "Booking ID or reference is required." },
        { status: 400 }
      );
    }

    // 2. Fetch booking (by ID or bookingReference) along with its payment status
    const booking = await prisma.booking.findFirst({
      where: {
        OR: [{ id }, { bookingReference: id }],
      },
      select: {
        id: true,
        bookingReference: true,
        userId: true,
        payment: {
          select: {
            id: true,
            amount: true,
            currency: true,
            method: true,
            status: true,
            transactionRef: true,
            createdAt: true,
            updatedAt: true,
          },
        },
      },
    });

    if (!booking) {
      return NextResponse.json(
        { success: false, error: "Booking not found." },
        { status: 404 }
      );
    }

    // 3. Authorization check: user owns booking or is ADMIN / OWNER
    const isOwner = booking.userId === currentUser.id;
    const isAdmin = currentUser.role === "ADMIN" || currentUser.role === "OWNER";

    if (!isOwner && !isAdmin) {
      return NextResponse.json(
        { success: false, error: "Forbidden. You do not have access to payment status for this booking." },
        { status: 403 }
      );
    }

    if (!booking.payment) {
      return NextResponse.json(
        {
          success: true,
          data: {
            bookingId: booking.id,
            bookingReference: booking.bookingReference,
            paymentStatus: null,
            message: "No payment record exists for this booking.",
          },
        },
        { status: 200 }
      );
    }

    // 4. Return non-sensitive payment status details
    return NextResponse.json(
      {
        success: true,
        data: {
          id: booking.payment.id,
          bookingId: booking.id,
          bookingReference: booking.bookingReference,
          status: booking.payment.status,
          amount: booking.payment.amount,
          currency: booking.payment.currency,
          method: booking.payment.method,
          transactionRef: booking.payment.transactionRef,
          createdAt: booking.payment.createdAt,
          updatedAt: booking.payment.updatedAt,
        },
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch booking payment status";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
