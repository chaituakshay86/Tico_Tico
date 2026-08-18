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

export interface IPaymentGatewayAdapter {
  createPaymentIntent(
    payload: PaymentIntentPayload
  ): Promise<IntegrationResponse<PaymentIntentResult>>;
  verifyPayment(
    query: PaymentVerificationQuery
  ): Promise<IntegrationResponse<PaymentVerificationResult>>;
  refundPayment(
    payload: RefundPayload
  ): Promise<IntegrationResponse<RefundResult>>;
  handleWebhook(
    event: WebhookEventPayload
  ): Promise<IntegrationResponse<WebhookProcessingResult>>;
}
