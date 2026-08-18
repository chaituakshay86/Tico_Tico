import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/adminAuth";

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if (!auth.authorized) {
      return NextResponse.json(
        { success: false, error: auth.error },
        { status: auth.status }
      );
    }

    const { searchParams } = new URL(request.url);
    const statusParam = searchParams.get("status");
    const searchParam = searchParams.get("search");

    const where: Record<string, unknown> = {};

    if (statusParam && statusParam !== "ALL") {
      where.status = statusParam;
    }

    if (searchParam && searchParam.trim() !== "") {
      const query = searchParam.trim();
      where.OR = [
        { bookingReference: { contains: query, mode: "insensitive" } },
        { guestInfo: { fullName: { contains: query, mode: "insensitive" } } },
        { guestInfo: { email: { contains: query, mode: "insensitive" } } },
        { property: { title: { contains: query, mode: "insensitive" } } },
      ];
    }

    const bookings = await prisma.booking.findMany({
      where,
      orderBy: { createdAt: "desc" },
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
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        payment: {
          select: {
            id: true,
            amount: true,
            currency: true,
            method: true,
            status: true,
            transactionRef: true,
          },
        },
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: bookings,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch admin bookings";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
