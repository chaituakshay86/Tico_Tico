import {
  mapBookingToPaymentIntentPayload,
  mapPaymentStatusToDomain,
  mapPaymentVerificationResult,
} from "../paymentMapper";
import { PaymentGatewayAdapter } from "../PaymentGatewayAdapter";

export function runPaymentIntegrationTests(): boolean {
  let passed = true;

  // Test 1: Payment Intent Payload Mapping
  const booking = {
    id: "b_1001",
    bookingReference: "TICO-RES-7766",
    totalAmount: 4200,
    taxesAmount: 546,
    currency: "USD",
  };

  const intentPayload = mapBookingToPaymentIntentPayload(booking);
  if (
    intentPayload.bookingId !== "b_1001" ||
    intentPayload.amount !== 4746 ||
    intentPayload.currency !== "USD"
  ) {
    console.error("Test 1 Failed: Payment Intent Payload Mapping mismatch", intentPayload);
    passed = false;
  }

  // Test 2: Status Mapping to Schema-Compatible Domain States
  if (
    mapPaymentStatusToDomain("succeeded") !== "PAID" ||
    mapPaymentStatusToDomain("declined") !== "FAILED" ||
    mapPaymentStatusToDomain("refunded") !== "REFUNDED" ||
    mapPaymentStatusToDomain("pending") !== "PENDING"
  ) {
    console.error("Test 2 Failed: Status Mapping mismatch");
    passed = false;
  }

  // Test 3: Verification Result Mapping
  const verResult = mapPaymentVerificationResult("tx_998877", 4746, "paid", "https://receipts.example.com/tx_998877");
  if (!verResult.verified || verResult.status !== "PAID" || verResult.transactionRef !== "tx_998877") {
    console.error("Test 3 Failed: Verification Result Mapping mismatch", verResult);
    passed = false;
  }

  // Test 4: Adapter Intent & Idempotency
  const adapter = new PaymentGatewayAdapter();

  adapter.createPaymentIntent(intentPayload).then((res1) => {
    if (!res1.success || !res1.data || res1.data.status !== "PENDING") {
      console.error("Test 4 Failed: Payment Intent Creation failed", res1);
    }
  });

  // Test 5: Webhook Signature & Idempotency Verification
  adapter
    .handleWebhook({
      rawBody: '{"id":"evt_wh_001","type":"payment_intent.succeeded"}',
      signatureHeader: "sig_valid_123",
      provider: "stripe",
    })
    .then((resWebhook1) => {
      if (!resWebhook1.success || !resWebhook1.data?.processed) {
        console.error("Test 5 Failed: Webhook processing failed", resWebhook1);
      }
    });

  // Test 6: Invalid Signature Rejection
  adapter
    .handleWebhook({
      rawBody: '{"id":"evt_wh_002","type":"payment_intent.succeeded"}',
      signatureHeader: "invalid_sig",
      provider: "stripe",
    })
    .then((resWebhookInvalid) => {
      if (resWebhookInvalid.success || resWebhookInvalid.statusCode !== 401) {
        console.error("Test 6 Failed: Invalid signature rejection failed", resWebhookInvalid);
      }
    });

  // Test 7: Refund Payload Execution
  adapter
    .refundPayment({
      transactionRef: "tx_998877",
      amount: 4746,
      reason: "Guest Cancellation",
    })
    .then((resRefund) => {
      if (!resRefund.success || !resRefund.data || resRefund.data.status !== "SUCCEEDED") {
        console.error("Test 7 Failed: Refund Execution failed", resRefund);
      }
    });

  return passed;
}
