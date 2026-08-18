import {
  mapCloudBedsToProperty,
  mapCloudBedsReservationToResult,
  mapPricingQueryResult,
  mapAvailabilityQueryResult,
} from "../cloudbedsMapper";
import { CloudBedsAdapter } from "../CloudBedsAdapter";

export function runCloudBedsIntegrationTests(): boolean {
  let passed = true;

  // Test 1: Property Mapping
  const rawProperty = {
    propertyID: "CB-VILLA-101",
    propertyName: "Test CloudBeds Sanctuary",
    propertyDescription: "Panoramic Oceanview Estate",
    propertyCity: "Peninsula Papagayo",
    rooms: [{ roomTypeName: "Master Villa", maxGuests: 10, bedrooms: 5, bathrooms: 5.5 }],
    ratePerNight: 3500,
  };

  const mappedProp = mapCloudBedsToProperty(rawProperty);
  if (mappedProp.id !== "CB-VILLA-101" || mappedProp.title !== "Test CloudBeds Sanctuary") {
    console.error("Test 1 Failed: Property Mapping mismatch", mappedProp);
    passed = false;
  }

  // Test 2: Reservation Mapping
  const rawRes = {
    reservationID: "12345",
    subID: "CB-12345",
    status: "confirmed",
    startDate: "2026-12-01",
    endDate: "2026-12-05",
    total: 14000,
  };

  const mappedRes = mapCloudBedsReservationToResult(rawRes);
  if (mappedRes.reservationId !== "12345" || mappedRes.status !== "CONFIRMED") {
    console.error("Test 2 Failed: Reservation Mapping mismatch", mappedRes);
    passed = false;
  }

  // Test 3: Pricing calculation mapping (13% Costa Rica tax)
  const pricing = mapPricingQueryResult("villa-1", 1000, 5, 0.13);
  if (pricing.subtotal !== 5000 || pricing.taxesAndFees !== 650 || pricing.totalAmount !== 5650) {
    console.error("Test 3 Failed: Pricing Math mismatch", pricing);
    passed = false;
  }

  // Test 4: Availability Mapping
  const avail = mapAvailabilityQueryResult("villa-1", true, []);
  if (!avail.isAvailable || avail.propertyId !== "villa-1") {
    console.error("Test 4 Failed: Availability mapping error", avail);
    passed = false;
  }

  // Test 5: Adapter Contract Methods
  const adapter = new CloudBedsAdapter();

  adapter.getProperties().then((res) => {
    if (!res.success || !res.data) {
      console.error("Test 5 Failed: Adapter getProperties failed");
    }
  });

  adapter
    .createReservation({
      propertyId: "villa-1",
      checkIn: "2026-11-10",
      checkOut: "2026-11-15",
      guests: 4,
      guestName: "John Doe",
      guestEmail: "john@example.com",
      guestPhone: "+15550199",
      totalAmount: 12500,
    })
    .then((res) => {
      if (!res.success || !res.data || res.data.status !== "CONFIRMED") {
        console.error("Test 5 Failed: Adapter createReservation failed");
      }
    });

  return passed;
}
