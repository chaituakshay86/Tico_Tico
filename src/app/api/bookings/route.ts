import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { enforceRateLimit } from "@/lib/rateLimit";
import { extractToken, verifyToken } from "@/lib/auth";
import { eventBus } from "@/lib/events/bus";
import { createEventEnvelope } from "@/lib/events/publisher";

export async function POST(request: NextRequest) {
  try {
    const rateLimitRes = await enforceRateLimit(request, "bookings:create", 10, 60);
    if (rateLimitRes) return rateLimitRes;

    const body = await request.json();

    const {
      propertyId,
      userId,
      checkIn,
      checkOut,
      guests,
      guestInfo,
      specialRequests,
      paymentMethod,
    } = body;

    // 1. Basic Field Validation
    if (!propertyId || typeof propertyId !== "string") {
      return NextResponse.json(
        { success: false, error: "Valid propertyId is required" },
        { status: 400 }
      );
    }

    if (!checkIn || !checkOut) {
      return NextResponse.json(
        { success: false, error: "checkIn and checkOut dates are required" },
        { status: 400 }
      );
    }

    if (!guests || typeof guests !== "number" || guests < 1) {
      return NextResponse.json(
        { success: false, error: "Number of guests must be at least 1" },
        { status: 400 }
      );
    }

    if (
      !guestInfo ||
      typeof guestInfo !== "object" ||
      !guestInfo.fullName ||
      !guestInfo.email ||
      !guestInfo.phone
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "guestInfo requires fullName, email, and phone",
        },
        { status: 400 }
      );
    }

    // 2. Validate Property Existence
    const property = await prisma.property.findUnique({
      where: { id: propertyId },
    });

    if (!property) {
      return NextResponse.json(
        { success: false, error: "Property not found" },
        { status: 404 }
      );
    }

    if (guests > property.maxGuests) {
      return NextResponse.json(
        {
          success: false,
          error: `Number of guests exceeds property maximum allowed (${property.maxGuests})`,
        },
        { status: 400 }
      );
    }

    // 3. Date Validation
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const now = new Date();
    now.setHours(0, 0, 0, 0);

    if (isNaN(checkInDate.getTime()) || isNaN(checkOutDate.getTime())) {
      return NextResponse.json(
        { success: false, error: "Invalid date format for checkIn or checkOut" },
        { status: 400 }
      );
    }

    if (checkInDate < now) {
      return NextResponse.json(
        { success: false, error: "checkIn date cannot be in the past" },
        { status: 400 }
      );
    }

    if (checkOutDate <= checkInDate) {
      return NextResponse.json(
        { success: false, error: "checkOut date must be after checkIn date" },
        { status: 400 }
      );
    }

    // 4. Availability / Overlap Check
    const conflictingBookings = await prisma.booking.findFirst({
      where: {
        propertyId,
        status: {
          in: ["PENDING", "CONFIRMED"],
        },
        AND: [
          { checkIn: { lt: checkOutDate } },
          { checkOut: { gt: checkInDate } },
        ],
      },
    });

    if (conflictingBookings) {
      return NextResponse.json(
        {
          success: false,
          error: "The requested property is unavailable for the selected date range",
        },
        { status: 409 }
      );
    }

    // 5. Booking Calculation
    const diffTime = Math.abs(checkOutDate.getTime() - checkInDate.getTime());
    const nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const totalAmount = parseFloat((nights * property.pricePerNight).toFixed(2));
    const taxesAmount = parseFloat((totalAmount * 0.13).toFixed(2)); // 13% Costa Rica tax

    // 6. Generate Unique Booking Reference
    const bookingReference = `TICO-${Date.now().toString(36).toUpperCase()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    // Extract authenticated user identity from verified JWT token / session (anti-spoof protection)
    let validUserId: string | null = null;
    const token = extractToken(request);
    if (token) {
      const tokenPayload = verifyToken(token);
      if (tokenPayload?.userId) {
        const authenticatedUser = await prisma.user.findUnique({
          where: { id: tokenPayload.userId },
          select: { id: true },
        });
        if (authenticatedUser) {
          validUserId = authenticatedUser.id;
        }
      }
    }

    // 7. Store Booking in Database with Authenticated User & Payment Link
    const newBooking = await prisma.booking.create({
      data: {
        bookingReference,
        checkIn: checkInDate,
        checkOut: checkOutDate,
        guests,
        totalAmount,
        taxesAmount,
        status: "PENDING",
        specialRequests: specialRequests || null,
        propertyId,
        userId: validUserId,
        guestInfo: {
          create: {
            fullName: guestInfo.fullName,
            email: guestInfo.email,
            phone: guestInfo.phone,
          },
        },
        payment: {
          create: {
            amount: totalAmount + taxesAmount,
            currency: "USD",
            method: paymentMethod || "CREDIT_CARD",
            status: "PENDING",
            ...(validUserId ? { user: { connect: { id: validUserId } } } : {}),
          },
        },
      },
      include: {
        property: {
          select: {
            id: true,
            title: true,
            slug: true,
            heroImage: true,
          },
        },
        guestInfo: true,
        payment: {
          select: {
            id: true,
            amount: true,
            currency: true,
            method: true,
            status: true,
            createdAt: true,
          },
        },
      },
    });

    // 8. Publish Domain Events via EventBus abstraction
    try {
      const bookingEnvelope = createEventEnvelope("booking.created", {
        bookingId: newBooking.id,
        bookingReference: newBooking.bookingReference,
        propertyId: newBooking.propertyId,
        userId: newBooking.userId || null,
        totalAmount: newBooking.totalAmount,
        checkIn: newBooking.checkIn.toISOString(),
        checkOut: newBooking.checkOut.toISOString(),
      });
      await eventBus.publish(bookingEnvelope);

      if (newBooking.payment) {
        const paymentEnvelope = createEventEnvelope("payment.created", {
          paymentId: newBooking.payment.id,
          bookingId: newBooking.id,
          amount: newBooking.payment.amount,
          currency: newBooking.payment.currency,
          status: newBooking.payment.status,
        });
        await eventBus.publish(paymentEnvelope);
      }
    } catch (eventError) {
      console.error("[Events] Non-fatal error publishing booking created domain events:", eventError);
    }

    return NextResponse.json(
      {
        success: true,
        message: "Booking created successfully",
        data: newBooking,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to create booking";
    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 }
    );
  }
}
