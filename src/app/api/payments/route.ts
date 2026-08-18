import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { extractToken, verifyToken } from "@/lib/auth";
import { PaymentMethodEnum } from "@/lib/enums";
import type { PaymentMethod } from "@/lib/enums";
import { eventBus } from "@/lib/events/bus";
import { createEventEnvelope } from "@/lib/events/publisher";

export async function POST(request: NextRequest) {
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

    // 2. Parse and validate request body
    const body = await request.json();
    const { bookingId, amount, method } = body;

    if (!bookingId || typeof bookingId !== "string") {
      return NextResponse.json(
        { success: false, error: "Valid bookingId is required." },
        { status: 400 }
      );
    }

    // 3. Verify booking existence
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { payment: true },
    });

    if (!booking) {
      return NextResponse.json(
        { success: false, error: "Booking not found." },
        { status: 404 }
      );
    }

    // 4. Verify authorization: user owns the booking or is admin/owner
    const isOwner = booking.userId === currentUser.id;
    const isAdmin = currentUser.role === "ADMIN" || currentUser.role === "OWNER";

    if (!isOwner && !isAdmin) {
      return NextResponse.json(
        { success: false, error: "Forbidden. You do not have permission to process payment for this booking." },
        { status: 403 }
      );
    }

    // 5. Check if booking already has a payment record
    if (booking.payment) {
      return NextResponse.json(
        { success: false, error: "Payment record already exists for this booking." },
        { status: 409 }
      );
    }

    // 6. Validate payment amount against the booking total (totalAmount + taxesAmount)
    const expectedAmount = parseFloat((booking.totalAmount + booking.taxesAmount).toFixed(2));
    if (typeof amount === "number") {
      const providedAmount = parseFloat(amount.toFixed(2));
      if (Math.abs(providedAmount - expectedAmount) > 0.01) {
        return NextResponse.json(
          {
            success: false,
            error: `Payment amount (${providedAmount}) does not match booking required total (${expectedAmount}).`,
          },
          { status: 400 }
        );
      }
    }

    // 7. Validate payment method
    let paymentMethod: PaymentMethod = PaymentMethodEnum.CREDIT_CARD;
    if (method) {
      if (Object.values(PaymentMethodEnum).includes(method as PaymentMethod)) {
        paymentMethod = method as PaymentMethod;
      } else {
        return NextResponse.json(
          { success: false, error: `Invalid payment method. Allowed: ${Object.values(PaymentMethodEnum).join(", ")}` },
          { status: 400 }
        );
      }
    }

    // 8. Generate unique payment / reference identifier
    const transactionRef = `PAY-REF-${Date.now().toString(36).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

    // 9. Create payment record using existing Payment model with initial PENDING status linked to authenticated user
    const payment = await prisma.payment.create({
      data: {
        bookingId: booking.id,
        userId: currentUser.id,
        amount: expectedAmount,
        currency: "USD",
        method: paymentMethod,
        status: "PENDING",
        transactionRef,
      },
      include: {
        booking: {
          select: {
            id: true,
            bookingReference: true,
            status: true,
          },
        },
      },
    });

    // Publish PaymentCreated domain event via EventBus abstraction
    try {
      const paymentEnvelope = createEventEnvelope("payment.created", {
        paymentId: payment.id,
        bookingId: payment.bookingId,
        amount: payment.amount,
        currency: payment.currency,
        status: payment.status,
      });
      await eventBus.publish(paymentEnvelope);
    } catch (eventError) {
      console.error("[Events] Non-fatal error publishing payment.created event:", eventError);
    }

    return NextResponse.json(
      {
        success: true,
        message: "Payment record initialized successfully",
        data: {
          id: payment.id,
          bookingId: payment.bookingId,
          bookingReference: payment.booking.bookingReference,
          amount: payment.amount,
          currency: payment.currency,
          method: payment.method,
          status: payment.status,
          transactionRef: payment.transactionRef,
          createdAt: payment.createdAt,
          updatedAt: payment.updatedAt,
        },
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to create payment record";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
