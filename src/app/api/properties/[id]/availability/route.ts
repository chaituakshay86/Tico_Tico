import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(request.url);

    const checkInParam = searchParams.get("checkIn");
    const checkOutParam = searchParams.get("checkOut");

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Property ID or slug is required" },
        { status: 400 }
      );
    }

    const property = await prisma.property.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
      select: {
        id: true,
        slug: true,
        title: true,
        pricePerNight: true,
        maxGuests: true,
      },
    });

    if (!property) {
      return NextResponse.json(
        { success: false, error: "Property not found" },
        { status: 404 }
      );
    }

    // Retrieve active bookings for the property
    const activeBookings = await prisma.booking.findMany({
      where: {
        propertyId: property.id,
        status: {
          in: ["PENDING", "CONFIRMED"],
        },
      },
      select: {
        id: true,
        checkIn: true,
        checkOut: true,
        status: true,
      },
      orderBy: {
        checkIn: "asc",
      },
    });

    let isAvailable = true;
    let isRequestedRangeValid = true;
    let dateRangeError: string | null = null;

    if (checkInParam && checkOutParam) {
      const requestedCheckIn = new Date(checkInParam);
      const requestedCheckOut = new Date(checkOutParam);

      if (isNaN(requestedCheckIn.getTime()) || isNaN(requestedCheckOut.getTime())) {
        isRequestedRangeValid = false;
        dateRangeError = "Invalid date format provided for checkIn or checkOut";
      } else if (requestedCheckOut <= requestedCheckIn) {
        isRequestedRangeValid = false;
        dateRangeError = "checkOut date must be after checkIn date";
      } else {
        // Check overlap with existing active bookings
        const hasConflict = activeBookings.some((booking: any) => {
          const bCheckIn = new Date(booking.checkIn);
          const bCheckOut = new Date(booking.checkOut);
          return requestedCheckIn < bCheckOut && requestedCheckOut > bCheckIn;
        });

        isAvailable = !hasConflict;
      }
    }

    return NextResponse.json(
      {
        success: true,
        propertyId: property.id,
        slug: property.slug,
        title: property.title,
        pricePerNight: property.pricePerNight,
        maxGuests: property.maxGuests,
        available: isRequestedRangeValid ? isAvailable : false,
        dateRangeError,
        bookedRanges: activeBookings,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch property availability";
    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 }
    );
  }
}
