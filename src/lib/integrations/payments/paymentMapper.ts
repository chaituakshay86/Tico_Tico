import {
  PaymentIntentPayload,
  PaymentVerificationResult,
} from "../types/integrationTypes";

export interface DomainBookingPaymentInput {
  id: string;
  bookingReference: string;
  totalAmount: number;
  taxesAmount: number;
  currency?: string;
}

export function mapBookingToPaymentIntentPayload(
  booking: DomainBookingPaymentInput
): PaymentIntentPayload {
  const total = Math.round(((booking.totalAmount || 0) + (booking.taxesAmount || 0)) * 100) / 100;
  return {
    bookingId: booking.id,
    bookingReference: booking.bookingReference,
    amount: total,
    currency: booking.currency || "USD",
    description: `TicoTico Villa Reservation Payment for ${booking.bookingReference}`,
    metadata: {
      bookingId: booking.id,
      bookingRef: booking.bookingReference,
    },
  };
}

export function mapPaymentStatusToDomain(
  gatewayStatus: string
): "PENDING" | "PAID" | "REFUNDED" | "FAILED" {
  const s = (gatewayStatus || "").toLowerCase();
  if (s === "succeeded" || s === "paid" || s === "completed") {
    return "PAID";
  }
  if (s === "refunded" || s === "partially_refunded") {
    return "REFUNDED";
  }
  if (s === "failed" || s === "declined" || s === "canceled") {
    return "FAILED";
  }
  return "PENDING";
}

export function mapPaymentVerificationResult(
  transactionRef: string,
  amount: number,
  rawStatus: string,
  receiptUrl?: string
): PaymentVerificationResult {
  const domainStatus = mapPaymentStatusToDomain(rawStatus);
  return {
    verified: domainStatus === "PAID",
    status: domainStatus,
    transactionRef,
    amount,
    receiptUrl: receiptUrl || undefined,
  };
}
