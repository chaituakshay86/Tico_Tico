import { PaymentGatewayConfig } from "./types";
import {
  PaymentConfigurationError,
  PaymentAuthenticationError,
  PaymentTimeoutError,
  PaymentIntegrationError,
  PaymentNotFoundError,
} from "./errors";

export class PaymentProviderClient {
  private config: PaymentGatewayConfig;

  constructor() {
    const providerName = process.env.PAYMENT_PROVIDER || "GENERIC_ADAPTER";
    const baseUrl = process.env.PAYMENT_API_BASE_URL || "https://api.paymentprovider.com/v1";
    const apiKey = process.env.PAYMENT_API_KEY || "";
    const webhookSecret = process.env.PAYMENT_WEBHOOK_SECRET || "";
    const timeoutMs = parseInt(process.env.PAYMENT_TIMEOUT_MS || "10000", 10);

    this.config = {
      providerName,
      baseUrl,
      apiKey,
      webhookSecret,
      timeoutMs,
    };
  }

  public isConfigured(): boolean {
    return Boolean(this.config.baseUrl && this.config.apiKey);
  }

  public getMissingConfigVariables(): string[] {
    const missing: string[] = [];
    if (!process.env.PAYMENT_API_BASE_URL) missing.push("PAYMENT_API_BASE_URL");
    if (!process.env.PAYMENT_API_KEY) missing.push("PAYMENT_API_KEY");
    return missing;
  }

  public async request<T>(
    endpoint: string,
    options: {
      method?: "GET" | "POST" | "PUT" | "DELETE";
      body?: unknown;
      headers?: Record<string, string>;
      idempotencyKey?: string;
    } = {}
  ): Promise<T> {
    if (!this.isConfigured()) {
      throw new PaymentConfigurationError(
        `Payment provider client unconfigured. Missing: ${this.getMissingConfigVariables().join(", ")}`
      );
    }

    const { method = "GET", body, headers: customHeaders = {}, idempotencyKey } = options;
    const url = `${this.config.baseUrl}${endpoint.startsWith("/") ? "" : "/"}${endpoint}`;

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${this.config.apiKey}`,
      ...customHeaders,
    };

    if (idempotencyKey) {
      headers["Idempotency-Key"] = idempotencyKey;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.config.timeoutMs);

    try {
      const response = await fetch(url, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (response.status === 401 || response.status === 403) {
        throw new PaymentAuthenticationError();
      }

      if (response.status === 404) {
        throw new PaymentNotFoundError();
      }

      if (!response.ok) {
        const errorText = await response.text().catch(() => "Unknown Payment Gateway API Error");
        throw new PaymentIntegrationError(
          `Payment Provider HTTP ${response.status}: ${errorText}`,
          "PAYMENT_HTTP_ERROR",
          response.status
        );
      }

      return (await response.json()) as T;
    } catch (error: unknown) {
      clearTimeout(timeoutId);

      if (error instanceof PaymentIntegrationError) {
        throw error;
      }

      if (error instanceof Error && error.name === "AbortError") {
        throw new PaymentTimeoutError(`Payment request timed out after ${this.config.timeoutMs}ms`);
      }

      const message = error instanceof Error ? error.message : "Unknown transport error";
      throw new PaymentIntegrationError(`Payment transport failure: ${message}`, "PAYMENT_TRANSPORT_ERROR", 500);
    }
  }
}
