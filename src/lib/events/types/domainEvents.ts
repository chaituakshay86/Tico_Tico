export interface DomainEvent<T = Record<string, unknown>> {
  eventId: string;
  eventType: string;
  eventVersion: string;
  timestamp: string;
  entityId: string;
  payload: T;
}

export type EventType =
  | "booking.created"
  | "booking.confirmed"
  | "booking.cancelled"
  | "payment.created"
  | "payment.completed"
  | "payment.failed"
  | "review.created"
  | "user.registered"
  | "notification.created";

export interface BookingCreatedPayload {
  bookingId: string;
  bookingReference: string;
  propertyId: string;
  userId?: string | null;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalAmount: number;
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";
}

export interface BookingConfirmedPayload {
  bookingId: string;
  bookingReference: string;
  propertyId: string;
  confirmedAt: string;
}

export interface BookingCancelledPayload {
  bookingId: string;
  bookingReference: string;
  propertyId: string;
  cancelledAt: string;
  reason?: string;
}

export interface PaymentCreatedPayload {
  paymentId: string;
  bookingId: string;
  amount: number;
  currency: string;
  method: string;
  status: "PENDING" | "PAID" | "REFUNDED" | "FAILED";
}

export interface PaymentCompletedPayload {
  paymentId: string;
  bookingId: string;
  amount: number;
  transactionRef: string;
  completedAt: string;
}

export interface PaymentFailedPayload {
  paymentId: string;
  bookingId: string;
  reason?: string;
  failedAt: string;
}

export interface ReviewCreatedPayload {
  reviewId: string;
  propertyId: string;
  rating: number;
  userId?: string | null;
  createdAt: string;
}

export interface UserRegisteredPayload {
  userId: string;
  email: string;
  role: string;
  registeredAt: string;
}

export interface NotificationCreatedPayload {
  notificationId: string;
  userId: string;
  title: string;
  type: string;
  createdAt: string;
}

export type BookingCreatedEvent = DomainEvent<BookingCreatedPayload>;
export type BookingConfirmedEvent = DomainEvent<BookingConfirmedPayload>;
export type BookingCancelledEvent = DomainEvent<BookingCancelledPayload>;
export type PaymentCreatedEvent = DomainEvent<PaymentCreatedPayload>;
export type PaymentCompletedEvent = DomainEvent<PaymentCompletedPayload>;
export type PaymentFailedEvent = DomainEvent<PaymentFailedPayload>;
export type ReviewCreatedEvent = DomainEvent<ReviewCreatedPayload>;
export type UserRegisteredEvent = DomainEvent<UserRegisteredPayload>;
export type NotificationCreatedEvent = DomainEvent<NotificationCreatedPayload>;

export function createDomainEvent<T>(
  eventType: EventType,
  entityId: string,
  payload: T,
  version = "1.0"
): DomainEvent<T> {
  const randomId = "evt_" + Math.random().toString(36).substring(2, 11) + "_" + Date.now();
  return {
    eventId: randomId,
    eventType,
    eventVersion: version,
    timestamp: new Date().toISOString(),
    entityId,
    payload,
  };
}
