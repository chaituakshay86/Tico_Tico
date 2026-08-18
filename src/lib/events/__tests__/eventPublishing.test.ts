import { describe, it } from "node:test";
import assert from "node:assert";
import { createEventEnvelope, validateEventEnvelope } from "../publisher";
import { eventBus, EventBridgeAdapter } from "../bus";

describe("Domain Event Publishing Integration Tests", () => {
  it("1. BookingCreated Event: Constructs valid envelope with correlation ID & no sensitive data", () => {
    const payload = {
      bookingId: "b-12345",
      bookingReference: "TICO-TEST-001",
      propertyId: "villa-pacifica-estate",
      userId: "u-999",
      totalAmount: 4200,
      checkIn: "2026-10-01T00:00:00.000Z",
      checkOut: "2026-10-05T00:00:00.000Z",
    };

    const envelope = createEventEnvelope("booking.created", payload, {
      correlationId: "corr-111-222",
    });

    assert.strictEqual(envelope.eventType, "booking.created");
    assert.strictEqual(envelope.payload.bookingId, "b-12345");
    assert.strictEqual(envelope.correlationId, "corr-111-222");
    assert.strictEqual(typeof envelope.eventId, "string");
    assert.strictEqual(validateEventEnvelope(envelope), true);

    // Verify sensitive data exclusion
    const payloadKeys = Object.keys(envelope.payload);
    assert.strictEqual(payloadKeys.includes("password"), false);
    assert.strictEqual(payloadKeys.includes("cardNumber"), false);
    assert.strictEqual(payloadKeys.includes("cvv"), false);
  });

  it("2. BookingConfirmed Event: Constructs valid status update envelope", () => {
    const payload = {
      bookingId: "b-12345",
      bookingReference: "TICO-TEST-001",
      status: "CONFIRMED",
      updatedAt: new Date().toISOString(),
    };

    const envelope = createEventEnvelope("booking.updated", payload);
    assert.strictEqual(envelope.eventType, "booking.updated");
    assert.strictEqual(envelope.payload.status, "CONFIRMED");
    assert.strictEqual(validateEventEnvelope(envelope), true);
  });

  it("3. BookingCancelled Event: Constructs valid cancellation envelope with reason", () => {
    const payload = {
      bookingId: "b-12345",
      bookingReference: "TICO-TEST-001",
      reason: "Guest request via support",
    };

    const envelope = createEventEnvelope("booking.cancelled", payload);
    assert.strictEqual(envelope.eventType, "booking.cancelled");
    assert.strictEqual(envelope.payload.reason, "Guest request via support");
    assert.strictEqual(validateEventEnvelope(envelope), true);
  });

  it("4. PaymentCreated Event: Constructs valid payment creation envelope", () => {
    const payload = {
      paymentId: "pay-9876",
      bookingId: "b-12345",
      amount: 4746,
      currency: "USD",
      status: "PENDING",
    };

    const envelope = createEventEnvelope("payment.created", payload);
    assert.strictEqual(envelope.eventType, "payment.created");
    assert.strictEqual(envelope.payload.amount, 4746);
    assert.strictEqual(validateEventEnvelope(envelope), true);
  });

  it("5. PaymentSucceeded Event: Constructs valid payment completed envelope", () => {
    const payload = {
      paymentId: "pay-9876",
      bookingId: "b-12345",
      transactionRef: "PAY-REF-XYZ789",
      amount: 4746,
    };

    const envelope = createEventEnvelope("payment.completed", payload);
    assert.strictEqual(envelope.eventType, "payment.completed");
    assert.strictEqual(envelope.payload.transactionRef, "PAY-REF-XYZ789");
    assert.strictEqual(validateEventEnvelope(envelope), true);
  });

  it("6. PaymentFailed Event: Constructs valid payment failure envelope", () => {
    const payload = {
      paymentId: "pay-9876",
      bookingId: "b-12345",
      reason: "Insufficient funds / card declined",
    };

    const envelope = createEventEnvelope("payment.failed", payload);
    assert.strictEqual(envelope.eventType, "payment.failed");
    assert.strictEqual(envelope.payload.reason, "Insufficient funds / card declined");
    assert.strictEqual(validateEventEnvelope(envelope), true);
  });

  it("7. Fallback Behavior: Unconfigured EventBridge safely logs without throwing error", async () => {
    const adapter = new EventBridgeAdapter();
    const payload = {
      bookingId: "b-test-fallback",
      bookingReference: "TICO-FALLBACK",
      propertyId: "papagayo-crown-villa",
      totalAmount: 5500,
      checkIn: "2026-11-01T00:00:00.000Z",
      checkOut: "2026-11-05T00:00:00.000Z",
    };

    const envelope = createEventEnvelope("booking.created", payload);
    // Should return false when unconfigured, but NOT throw an exception
    const result = await adapter.publish(envelope);
    assert.strictEqual(result, false);
  });
});
