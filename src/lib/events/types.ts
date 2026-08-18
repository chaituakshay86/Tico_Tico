// Domain Event Types and Standard Envelope Definition

export type DomainEventType =
  | "user.created"
  | "booking.created"
  | "booking.updated"
  | "booking.cancelled"
  | "payment.created"
  | "payment.completed"
  | "payment.failed"
  | "review.created"
  | "offer.created"
  | "property.updated";

export interface EventEnvelope<T = unknown> {
  eventId: string;
  eventType: DomainEventType;
  eventVersion: string;
  occurredAt: string;
  source: string;
  correlationId: string;
  payload: T;
}

// Concrete Payload Definitions

export interface UserCreatedPayload {
  userId: string;
  email: string;
  role: string;
}

export interface BookingCreatedPayload {
  bookingId: string;
  bookingReference: string;
  propertyId: string;
  userId?: string | null;
  totalAmount: number;
  checkIn: string;
  checkOut: string;
}

export interface BookingUpdatedPayload {
  bookingId: string;
  bookingReference: string;
  status: string;
  updatedAt: string;
}

export interface BookingCancelledPayload {
  bookingId: string;
  bookingReference: string;
  reason?: string;
}

export interface PaymentCreatedPayload {
  paymentId: string;
  bookingId: string;
  amount: number;
  currency: string;
  status: string;
}

export interface PaymentCompletedPayload {
  paymentId: string;
  bookingId: string;
  transactionRef: string;
  amount: number;
}

export interface PaymentFailedPayload {
  paymentId: string;
  bookingId: string;
  reason: string;
}

export interface ReviewCreatedPayload {
  reviewId: string;
  propertyId: string;
  rating: number;
  userId?: string | null;
}

export interface OfferCreatedPayload {
  offerId: string;
  code: string;
  discount: string;
}

export interface PropertyUpdatedPayload {
  propertyId: string;
  title: string;
  updatedFields: string[];
}

export interface EventBridgeConfig {
  provider: string;
  region: string;
  busName: string;
  accessKeyId?: string;
  secretAccessKey?: string;
}
