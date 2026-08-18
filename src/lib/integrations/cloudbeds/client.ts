import {
  CloudBedsClientConfig,
} from "./types";
import {
  CloudBedsConfigurationError,
  CloudBedsAuthenticationError,
  CloudBedsTimeoutError,
  CloudBedsError,
  CloudBedsNotFoundError,
} from "./errors";

export class CloudBedsClient {
  private config: CloudBedsClientConfig;

  constructor() {
    const baseUrl = process.env.CLOUDBEDS_API_BASE_URL || "https://api.cloudbeds.com/api/v1.2";
    const apiKey = process.env.CLOUDBEDS_API_KEY || "";
    const clientId = process.env.CLOUDBEDS_CLIENT_ID || "";
    const clientSecret = process.env.CLOUDBEDS_CLIENT_SECRET || "";
    const accessToken = process.env.CLOUDBEDS_ACCESS_TOKEN || "";
    const timeoutMs = parseInt(process.env.CLOUDBEDS_TIMEOUT_MS || "10000", 10);

    this.config = {
      baseUrl,
      apiKey,
      clientId,
      clientSecret,
      accessToken,
      timeoutMs,
    };
  }

  public isConfigured(): boolean {
    return Boolean(
      this.config.baseUrl &&
        (this.config.apiKey || this.config.accessToken || (this.config.clientId && this.config.clientSecret))
    );
  }

  public getMissingConfigVariables(): string[] {
    const missing: string[] = [];
    if (!process.env.CLOUDBEDS_API_BASE_URL) missing.push("CLOUDBEDS_API_BASE_URL");
    if (!process.env.CLOUDBEDS_API_KEY && !process.env.CLOUDBEDS_ACCESS_TOKEN) {
      missing.push("CLOUDBEDS_API_KEY (or CLOUDBEDS_ACCESS_TOKEN / OAuth credentials)");
    }
    return missing;
  }

  public async request<T>(
    endpoint: string,
    options: {
      method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
      body?: unknown;
      headers?: Record<string, string>;
      idempotencyKey?: string;
    } = {}
  ): Promise<T> {
    if (!this.isConfigured()) {
      throw new CloudBedsConfigurationError(
        `CloudBeds client unconfigured. Missing: ${this.getMissingConfigVariables().join(", ")}`
      );
    }

    const { method = "GET", body, headers: customHeaders = {}, idempotencyKey } = options;
    const url = `${this.config.baseUrl}${endpoint.startsWith("/") ? "" : "/"}${endpoint}`;

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...customHeaders,
    };

    if (this.config.accessToken) {
      headers["Authorization"] = `Bearer ${this.config.accessToken}`;
    } else if (this.config.apiKey) {
      headers["X-Api-Key"] = this.config.apiKey;
    }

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
        throw new CloudBedsAuthenticationError();
      }

      if (response.status === 404) {
        throw new CloudBedsNotFoundError();
      }

      if (!response.ok) {
        const errorText = await response.text().catch(() => "Unknown API Error");
        throw new CloudBedsError(
          `CloudBeds API HTTP ${response.status}: ${errorText}`,
          "CLOUDBEDS_API_HTTP_ERROR",
          response.status
        );
      }

      return (await response.json()) as T;
    } catch (error: unknown) {
      clearTimeout(timeoutId);

      if (error instanceof CloudBedsError) {
        throw error;
      }

      if (error instanceof Error && error.name === "AbortError") {
        throw new CloudBedsTimeoutError(`CloudBeds request timed out after ${this.config.timeoutMs}ms`);
      }

      const message = error instanceof Error ? error.message : "Unknown transport error";
      throw new CloudBedsError(`CloudBeds request transport failure: ${message}`, "CLOUDBEDS_TRANSPORT_ERROR", 500);
    }
  }
}
