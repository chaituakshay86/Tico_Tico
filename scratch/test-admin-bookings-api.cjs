const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function testQuery() {
  try {
    console.log("Testing prisma.booking.findMany...");
    const bookings = await prisma.booking.findMany({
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
        payment: {
          select: {
            id: true,
            amount: true,
            currency: true,
            method: true,
            status: true,
          },
        },
      },
    });
    console.log("SUCCESS: Found", bookings.length, "bookings.");
    console.log("Sample booking:", JSON.stringify(bookings[0], null, 2));
  } catch (err) {
    console.error("PRISMA QUERY ERROR:", err);
  } finally {
    await prisma.$disconnect();
  }
}

testQuery();
