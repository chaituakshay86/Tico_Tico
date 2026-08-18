import { GoogleBusinessProfileConfig } from "./types";
import {
  GoogleBusinessProfileConfigurationError,
  GoogleBusinessProfileAuthenticationError,
  GoogleBusinessProfileRateLimitError,
  GoogleBusinessProfileTimeoutError,
  GoogleBusinessProfileError,
  GoogleBusinessProfileNotFoundError,
} from "./errors";

export class GoogleBusinessProfileClient {
  private config: GoogleBusinessProfileConfig;

  constructor() {
    const baseUrl = process.env.GOOGLE_BUSINESS_PROFILE_API_BASE_URL || "https://mybusinessbusinessinformation.googleapis.com/v1";
    const clientId = process.env.GOOGLE_CLIENT_ID || "";
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET || "";
    const refreshToken = process.env.GOOGLE_REFRESH_TOKEN || "";
    const accountId = process.env.GOOGLE_ACCOUNT_ID || "";
    const locationId = process.env.GOOGLE_LOCATION_ID || "";
    const timeoutMs = parseInt(process.env.GOOGLE_TIMEOUT_MS || "10000", 10);

    this.config = {
      baseUrl,
      clientId,
      clientSecret,
      refreshToken,
      accountId,
      locationId,
      timeoutMs,
    };
  }

  public isConfigured(): boolean {
    return Boolean(
      this.config.baseUrl &&
        this.config.clientId &&
        this.config.clientSecret &&
        this.config.refreshToken &&
        this.config.accountId &&
        this.config.locationId
    );
  }

  public getMissingConfigVariables(): string[] {
    const missing: string[] = [];
    if (!process.env.GOOGLE_BUSINESS_PROFILE_API_BASE_URL) missing.push("GOOGLE_BUSINESS_PROFILE_API_BASE_URL");
    if (!process.env.GOOGLE_CLIENT_ID) missing.push("GOOGLE_CLIENT_ID");
    if (!process.env.GOOGLE_CLIENT_SECRET) missing.push("GOOGLE_CLIENT_SECRET");
    if (!process.env.GOOGLE_REFRESH_TOKEN) missing.push("GOOGLE_REFRESH_TOKEN");
    if (!process.env.GOOGLE_ACCOUNT_ID) missing.push("GOOGLE_ACCOUNT_ID");
    if (!process.env.GOOGLE_LOCATION_ID) missing.push("GOOGLE_LOCATION_ID");
    return missing;
  }

  public async request<T>(
    endpoint: string,
    options: {
      method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
      body?: unknown;
      headers?: Record<string, string>;
    } = {}
  ): Promise<T> {
    if (!this.isConfigured()) {
      throw new GoogleBusinessProfileConfigurationError(
        `Google Business Profile client unconfigured. Missing: ${this.getMissingConfigVariables().join(", ")}`
      );
    }

    const { method = "GET", body, headers: customHeaders = {} } = options;
    const url = `${this.config.baseUrl}${endpoint.startsWith("/") ? "" : "/"}${endpoint}`;

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...customHeaders,
    };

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
        throw new GoogleBusinessProfileAuthenticationError();
      }

      if (response.status === 429) {
        throw new GoogleBusinessProfileRateLimitError();
      }

      if (response.status === 404) {
        throw new GoogleBusinessProfileNotFoundError();
      }

      if (!response.ok) {
        const errorText = await response.text().catch(() => "Unknown Google API Error");
        throw new GoogleBusinessProfileError(
          `Google Business Profile API HTTP ${response.status}: ${errorText}`,
          "GOOGLE_API_HTTP_ERROR",
          response.status
        );
      }

      return (await response.json()) as T;
    } catch (error: unknown) {
      clearTimeout(timeoutId);

      if (error instanceof GoogleBusinessProfileError) {
        throw error;
      }

      if (error instanceof Error && error.name === "AbortError") {
        throw new GoogleBusinessProfileTimeoutError(`Google Business Profile request timed out after ${this.config.timeoutMs}ms`);
      }

      const message = error instanceof Error ? error.message : "Unknown transport error";
      throw new GoogleBusinessProfileError(`Google Business Profile transport failure: ${message}`, "GOOGLE_TRANSPORT_ERROR", 500);
    }
  }
}
