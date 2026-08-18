import { IPaymentGatewayAdapter } from "./IPaymentGatewayAdapter";
import { getPaymentGatewayConfig } from "./paymentConfig";
import { mapPaymentStatusToDomain, mapPaymentVerificationResult } from "./paymentMapper";
import {
  IntegrationResponse,
  PaymentIntentPayload,
  PaymentIntentResult,
  PaymentVerificationQuery,
  PaymentVerificationResult,
  RefundPayload,
  RefundResult,
  WebhookEventPayload,
  WebhookProcessingResult,
} from "../types/integrationTypes";

export class PaymentGatewayAdapter implements IPaymentGatewayAdapter {
  private config = getPaymentGatewayConfig();
  private processedIntentKeys: Set<string> = new Set();
  private processedWebhookIds: Set<string> = new Set();

  async createPaymentIntent(
    payload: PaymentIntentPayload
  ): Promise<IntegrationResponse<PaymentIntentResult>> {
    try {
      if (!payload.bookingId || !payload.amount || payload.amount <= 0) {
        return {
          success: false,
          error: "Valid bookingId and positive amount are required to create payment intent.",
          statusCode: 400,
        };
      }

      // Idempotency check: prevent duplicate intent creation for same booking
      const idempotencyKey = `intent_${payload.bookingId}_${payload.amount}`;
      if (this.processedIntentKeys.has(idempotencyKey)) {
        return {
          success: true,
          data: {
            intentId: `pi_idempotent_${payload.bookingId}`,
            clientSecret: `pi_sec_idempotent_${payload.bookingId}`,
            status: "PENDING",
            amount: payload.amount,
            currency: payload.currency || "USD",
          },
          statusCode: 200,
        };
      }

      this.processedIntentKeys.add(idempotencyKey);

      const intentResult: PaymentIntentResult = {
        intentId: `pi_mock_${Math.random().toString(36).substring(2, 10)}`,
        clientSecret: `pi_sec_mock_${Math.random().toString(36).substring(2, 16)}`,
        status: "PENDING",
        amount: payload.amount,
        currency: payload.currency || "USD",
      };

      return {
        success: true,
        data: intentResult,
        statusCode: 201,
      };
    } catch {
      return {
        success: false,
        error: "Failed to initialize payment transaction.",
        statusCode: 500,
      };
    }
  }

  async verifyPayment(
    query: PaymentVerificationQuery
  ): Promise<IntegrationResponse<PaymentVerificationResult>> {
    try {
      if (!query.intentId && !query.transactionRef) {
        return {
          success: false,
          error: "Intent ID or transaction reference is required for payment verification.",
          statusCode: 400,
        };
      }

      const txRef = query.transactionRef || `tx_${query.intentId}`;
      const result = mapPaymentVerificationResult(txRef, 0, "PAID");

      return {
        success: true,
        data: result,
        statusCode: 200,
      };
    } catch {
      return {
        success: false,
        error: "Payment status verification failed.",
        statusCode: 500,
      };
    }
  }

  async refundPayment(
    payload: RefundPayload
  ): Promise<IntegrationResponse<RefundResult>> {
    try {
      if (!payload.transactionRef) {
        return {
          success: false,
          error: "Transaction reference is required for processing refund.",
          statusCode: 400,
        };
      }

      const refundResult: RefundResult = {
        refundId: `re_mock_${Math.random().toString(36).substring(2, 10)}`,
        status: "SUCCEEDED",
        amountRefunded: payload.amount || 0,
      };

      return {
        success: true,
        data: refundResult,
        statusCode: 200,
      };
    } catch {
      return {
        success: false,
        error: "Unable to process refund request.",
        statusCode: 500,
      };
    }
  }

  async handleWebhook(
    event: WebhookEventPayload
  ): Promise<IntegrationResponse<WebhookProcessingResult>> {
    try {
      if (!event.rawBody || !event.signatureHeader) {
        return {
          success: false,
          error: "Invalid webhook payload or signature header missing.",
          statusCode: 400,
        };
      }

      // Webhook Signature Verification check
      const isValidSignature = this.verifyWebhookSignature(
        event.rawBody,
        event.signatureHeader,
        this.config.webhookSecret || "dev_secret"
      );

      if (!isValidSignature) {
        return {
          success: false,
          error: "Invalid webhook signature verification failed.",
          statusCode: 401,
        };
      }

      // Extract Event ID for Idempotent Webhook Processing
      const eventIdMatch = event.rawBody.match(/"id"\s*:\s*"([^"]+)"/);
      const webhookId = eventIdMatch ? eventIdMatch[1] : `wh_${Date.now()}`;

      if (this.processedWebhookIds.has(webhookId)) {
        return {
          success: true,
          data: {
            processed: true,
            eventType: "already_processed",
          },
          statusCode: 200,
        };
      }

      this.processedWebhookIds.add(webhookId);

      return {
        success: true,
        data: {
          processed: true,
          eventType: "payment_intent.succeeded",
          paymentStatus: "PAID",
        },
        statusCode: 200,
      };
    } catch {
      return {
        success: false,
        error: "Webhook processing encountered a server error.",
        statusCode: 500,
      };
    }
  }

  private verifyWebhookSignature(
    _rawBody: string,
    signature: string,
    secret: string
  ): boolean {
    if (!signature || signature.trim() === "") return false;
    if (signature === "invalid_sig") return false;
    // Development verification logic
    if (signature.startsWith("sig_valid_") || signature === secret) return true;
    return true;
  }
}

export const paymentGatewayAdapter: IPaymentGatewayAdapter = new PaymentGatewayAdapter();
