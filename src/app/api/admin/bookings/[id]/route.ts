import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/adminAuth";
import { BookingStatusEnum, PaymentStatusEnum } from "@/lib/enums";
import type { BookingStatus, PaymentStatus } from "@/lib/enums";
import { eventBus } from "@/lib/events/bus";
import { createEventEnvelope } from "@/lib/events/publisher";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireAdmin(request);
    if (!auth.authorized) {
      return NextResponse.json(
        { success: false, error: auth.error },
        { status: auth.status }
      );
    }

    const { id } = await params;

    const booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        property: {
          select: {
            id: true,
            title: true,
            location: true,
            heroImage: true,
            pricePerNight: true,
          },
        },
        guestInfo: true,
        payment: true,
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });

    if (!booking) {
      return NextResponse.json(
        { success: false, error: "Booking not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, data: booking },
      { status: 200 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch booking";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireAdmin(request);
    if (!auth.authorized) {
      return NextResponse.json(
        { success: false, error: auth.error },
        { status: auth.status }
      );
    }

    const { id } = await params;
    const body = await request.json();
    const { status, paymentStatus } = body;

    const booking = await prisma.booking.findUnique({
      where: { id },
      include: { payment: true },
    });

    if (!booking) {
      return NextResponse.json(
        { success: false, error: "Booking not found" },
        { status: 404 }
      );
    }

    const validBookingStatuses: BookingStatus[] = ["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"];
    const validPaymentStatuses: PaymentStatus[] = ["PENDING", "PAID", "REFUNDED", "FAILED"];

    let updatedStatus = booking.status;
    if (status && validBookingStatuses.includes(status as BookingStatus)) {
      updatedStatus = status as BookingStatus;
    }

    let updatedPaymentStatus = booking.payment?.status;
    if (paymentStatus && validPaymentStatuses.includes(paymentStatus as PaymentStatus)) {
      updatedPaymentStatus = paymentStatus as PaymentStatus;
    }

    const updatedBooking = await prisma.booking.update({
      where: { id },
      data: {
        status: updatedStatus,
        ...(booking.payment && paymentStatus
          ? {
              payment: {
                update: {
                  status: updatedPaymentStatus,
                },
              },
            }
          : {}),
      },
      include: {
        property: {
          select: {
            id: true,
            title: true,
            location: true,
            heroImage: true,
          },
        },
        guestInfo: true,
        payment: true,
      },
    });

    // Publish status transition events via EventBus abstraction
    try {
      if (updatedStatus === "CONFIRMED" && booking.status !== "CONFIRMED") {
        const confirmEnvelope = createEventEnvelope("booking.updated", {
          bookingId: updatedBooking.id,
          bookingReference: updatedBooking.bookingReference,
          status: "CONFIRMED",
          updatedAt: updatedBooking.updatedAt.toISOString(),
        });
        await eventBus.publish(confirmEnvelope);
      }

      if (updatedStatus === "CANCELLED" && booking.status !== "CANCELLED") {
        const cancelEnvelope = createEventEnvelope("booking.cancelled", {
          bookingId: updatedBooking.id,
          bookingReference: updatedBooking.bookingReference,
          reason: body.reason || "Status updated to CANCELLED",
        });
        await eventBus.publish(cancelEnvelope);
      }

      if (updatedBooking.payment && updatedPaymentStatus === "PAID" && booking.payment?.status !== "PAID") {
        const paySuccessEnvelope = createEventEnvelope("payment.completed", {
          paymentId: updatedBooking.payment.id,
          bookingId: updatedBooking.id,
          transactionRef: updatedBooking.payment.transactionRef || updatedBooking.bookingReference,
          amount: updatedBooking.payment.amount,
        });
        await eventBus.publish(paySuccessEnvelope);
      }

      if (updatedBooking.payment && updatedPaymentStatus === "FAILED" && booking.payment?.status !== "FAILED") {
        const payFailedEnvelope = createEventEnvelope("payment.failed", {
          paymentId: updatedBooking.payment.id,
          bookingId: updatedBooking.id,
          reason: body.failureReason || "Payment status marked FAILED",
        });
        await eventBus.publish(payFailedEnvelope);
      }
    } catch (eventError) {
      console.error("[Events] Non-fatal error publishing booking/payment status transition events:", eventError);
    }

    return NextResponse.json(
      {
        success: true,
        message: "Booking updated successfully",
        data: updatedBooking,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to update booking";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
