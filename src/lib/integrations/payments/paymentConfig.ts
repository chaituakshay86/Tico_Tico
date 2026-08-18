export interface PaymentGatewayConfig {
  apiKey: string;
  secretKey: string;
  webhookSecret: string;
  isConfigured: boolean;
}

export function getPaymentGatewayConfig(): PaymentGatewayConfig {
  const apiKey = process.env.PAYMENT_GATEWAY_API_KEY || "";
  const secretKey = process.env.PAYMENT_GATEWAY_SECRET_KEY || "";
  const webhookSecret = process.env.PAYMENT_GATEWAY_WEBHOOK_SECRET || "";

  return {
    apiKey,
    secretKey,
    webhookSecret,
    isConfigured: Boolean(apiKey && secretKey),
  };
}
