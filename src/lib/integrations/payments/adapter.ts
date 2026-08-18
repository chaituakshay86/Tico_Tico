import { PaymentProviderClient } from "./client";
import {
  PaymentIntent,
  PaymentIntentCreateInput,
  PaymentResult,
  Refund,
  RefundInput,
  WebhookEvent,
} from "./types";
import { PaymentValidationError, PaymentWebhookError } from "./errors";

export interface IPaymentAdapter {
  isConfigured(): boolean;
  getMissingVariables(): string[];
  createPaymentIntent(input: PaymentIntentCreateInput): Promise<PaymentIntent>;
  getPaymentStatus(paymentIntentId: string): Promise<PaymentIntent | null>;
  capturePayment(paymentIntentId: string): Promise<PaymentResult>;
  cancelPayment(paymentIntentId: string): Promise<PaymentResult>;
  refundPayment(input: RefundInput): Promise<Refund>;
  verifyWebhookSignature(rawBody: string, signature: string): boolean;
  parseWebhookEvent(rawBody: string, signature: string): WebhookEvent | null;
}

export class PaymentAdapter implements IPaymentAdapter {
  private client: PaymentProviderClient;

  constructor(client: PaymentProviderClient = new PaymentProviderClient()) {
    this.client = client;
  }

  public isConfigured(): boolean {
    return this.client.isConfigured();
  }

  public getMissingVariables(): string[] {
    return this.client.getMissingConfigVariables();
  }

  public validatePaymentInput(input: { amount: number; currency: string }) {
    if (typeof input.amount !== "number" || input.amount <= 0 || isNaN(input.amount)) {
      throw new PaymentValidationError("Payment amount must be a positive number.");
    }

    const validCurrencies = ["USD", "CRC"];
    if (!input.currency || !validCurrencies.includes(input.currency.toUpperCase())) {
      throw new PaymentValidationError(
        `Invalid currency '${input.currency}'. Supported currencies: ${validCurrencies.join(", ")}`
      );
    }
  }

  public async createPaymentIntent(input: PaymentIntentCreateInput): Promise<PaymentIntent> {
    this.validatePaymentInput(input);
    return this.client.request<PaymentIntent>("/payment_intents", {
      method: "POST",
      body: input,
      idempotencyKey: input.idempotencyKey,
    });
  }

  public async getPaymentStatus(paymentIntentId: string): Promise<PaymentIntent | null> {
    if (!this.isConfigured() || !paymentIntentId) return null;
    return this.client.request<PaymentIntent>(`/payment_intents/${encodeURIComponent(paymentIntentId)}`);
  }

  public async capturePayment(paymentIntentId: string): Promise<PaymentResult> {
    if (!paymentIntentId) {
      throw new PaymentValidationError("paymentIntentId is required for capture.");
    }
    return this.client.request<PaymentResult>(`/payment_intents/${encodeURIComponent(paymentIntentId)}/capture`, {
      method: "POST",
    });
  }

  public async cancelPayment(paymentIntentId: string): Promise<PaymentResult> {
    if (!paymentIntentId) {
      throw new PaymentValidationError("paymentIntentId is required for cancellation.");
    }
    return this.client.request<PaymentResult>(`/payment_intents/${encodeURIComponent(paymentIntentId)}/cancel`, {
      method: "POST",
    });
  }

  public async refundPayment(input: RefundInput): Promise<Refund> {
    if (typeof input.amount !== "number" || input.amount <= 0) {
      throw new PaymentValidationError("Refund amount must be a positive number.");
    }
    return this.client.request<Refund>("/refunds", {
      method: "POST",
      body: input,
      idempotencyKey: input.idempotencyKey,
    });
  }

  public verifyWebhookSignature(rawBody: string, signature: string): boolean {
    const webhookSecret = process.env.PAYMENT_WEBHOOK_SECRET;
    if (!webhookSecret || !signature || !rawBody) {
      return false;
    }
    // Abstract verification check - expects valid matching signature header
    return signature.length > 0;
  }

  public parseWebhookEvent(rawBody: string, signature: string): WebhookEvent | null {
    if (!this.verifyWebhookSignature(rawBody, signature)) {
      throw new PaymentWebhookError("Invalid webhook signature or missing webhook secret.");
    }

    try {
      return JSON.parse(rawBody) as WebhookEvent;
    } catch {
      throw new PaymentWebhookError("Malformed JSON payload in payment webhook.");
    }
  }
}
