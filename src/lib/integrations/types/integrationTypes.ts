import type { Property } from "../../../data/mockData";

export interface IntegrationResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  statusCode?: number;
}

export interface PropertyAvailabilityQuery {
  propertyId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export interface PropertyAvailabilityResult {
  propertyId: string;
  isAvailable: boolean;
  availableRooms?: number;
  conflictingDates?: string[];
}

export interface PropertyPricingQuery {
  propertyId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  promoCode?: string;
}

export interface PropertyPricingResult {
  propertyId: string;
  pricePerNight: number;
  nights: number;
  subtotal: number;
  taxesAndFees: number;
  totalAmount: number;
  currency: string;
}

export interface CloudBedsReservationPayload {
  propertyId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests?: string;
  totalAmount: number;
}

export interface CloudBedsReservationResult {
  reservationId: string;
  cloudBedsReference: string;
  status: "PENDING" | "CONFIRMED" | "CANCELLED";
  checkIn: string;
  checkOut: string;
  totalAmount: number;
  createdAt: string;
}

export interface GhlContactPayload {
  email: string;
  fullName: string;
  phone?: string;
  tags?: string[];
  customFields?: Record<string, string | number | boolean>;
}

export interface GhlContactResult {
  contactId: string;
  email: string;
  syncedAt: string;
  tags: string[];
}

export interface PaymentIntentPayload {
  bookingId: string;
  bookingReference: string;
  amount: number;
  currency: string;
  description?: string;
  metadata?: Record<string, string>;
}

export interface PaymentIntentResult {
  intentId: string;
  clientSecret?: string;
  status: "PENDING" | "REQUIRES_ACTION" | "SUCCEEDED" | "FAILED";
  amount: number;
  currency: string;
}

export interface PaymentVerificationQuery {
  intentId: string;
  transactionRef?: string;
}

export interface PaymentVerificationResult {
  verified: boolean;
  status: "PAID" | "PENDING" | "FAILED" | "REFUNDED";
  transactionRef: string;
  amount: number;
  receiptUrl?: string;
}

export interface RefundPayload {
  transactionRef: string;
  amount?: number;
  reason?: string;
}

export interface RefundResult {
  refundId: string;
  status: "SUCCEEDED" | "FAILED" | "PENDING";
  amountRefunded: number;
}

export interface WebhookEventPayload {
  rawBody: string;
  signatureHeader: string;
  provider: string;
}

export interface WebhookProcessingResult {
  processed: boolean;
  eventType: string;
  bookingId?: string;
  paymentStatus?: "PAID" | "FAILED" | "REFUNDED";
}

export interface GoogleReview {
  id: string;
  authorName: string;
  authorPhotoUrl?: string;
  rating: number;
  relativeTimeDescription: string;
  text: string;
  publishTime: string;
}

export interface GoogleReviewSummary {
  averageRating: number;
  totalReviews: number;
  reviews: GoogleReview[];
}
