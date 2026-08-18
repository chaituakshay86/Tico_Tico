// Normalized Payment Gateway Types

export type PaymentGatewayStatus =
  | "REQUIRES_PAYMENT_METHOD"
  | "REQUIRES_CONFIRMATION"
  | "REQUIRES_ACTION"
  | "PROCESSING"
  | "SUCCEEDED"
  | "CANCELLED"
  | "FAILED"
  | "REFUNDED";

export interface PaymentIntent {
  id: string;
  bookingId: string;
  amount: number;
  currency: string;
  status: PaymentGatewayStatus;
  clientSecret?: string;
  transactionRef: string;
  idempotencyKey?: string;
  createdAt: string;
  metadata?: Record<string, string>;
}

export interface PaymentIntentCreateInput {
  bookingId: string;
  amount: number;
  currency: string;
  description?: string;
  guestEmail?: string;
  idempotencyKey?: string;
  metadata?: Record<string, string>;
}

export interface PaymentResult {
  success: boolean;
  paymentIntentId: string;
  status: PaymentGatewayStatus;
  transactionRef: string;
  amount: number;
  currency: string;
  errorMessage?: string;
}

export interface Refund {
  id: string;
  paymentIntentId: string;
  amount: number;
  currency: string;
  reason?: string;
  status: "PENDING" | "SUCCEEDED" | "FAILED";
  createdAt: string;
}

export interface RefundInput {
  paymentIntentId: string;
  amount: number;
  reason?: string;
  idempotencyKey?: string;
}

export interface WebhookEvent<T = unknown> {
  id: string;
  type: string;
  provider: string;
  createdAt: string;
  data: T;
}

export interface PaymentGatewayConfig {
  providerName: string;
  baseUrl: string;
  apiKey?: string;
  webhookSecret?: string;
  timeoutMs: number;
}
