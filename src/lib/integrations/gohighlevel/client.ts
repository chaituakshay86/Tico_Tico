import type { GoHighLevelClientConfig } from "./types";
import { getGhlConfig } from "./ghlConfig";
import {
  GoHighLevelConfigurationError,
  GoHighLevelAuthenticationError,
  GoHighLevelRateLimitError,
  GoHighLevelTimeoutError,
  GoHighLevelValidationError,
  GoHighLevelError,
  GoHighLevelNotFoundError,
} from "./errors";

export class GoHighLevelClient {
  private config: GoHighLevelClientConfig;

  constructor(customConfig?: Partial<GoHighLevelClientConfig>) {
    const ghlConfig = getGhlConfig();
    this.config = {
      baseUrl: customConfig?.baseUrl || ghlConfig.apiUrl,
      apiKey: customConfig?.apiKey ?? ghlConfig.apiKey,
      locationId: customConfig?.locationId ?? ghlConfig.locationId,
      timeoutMs: customConfig?.timeoutMs ?? ghlConfig.timeoutMs,
    };
  }

  public isConfigured(): boolean {
    return Boolean(this.config.baseUrl && this.config.apiKey && this.config.locationId);
  }

  public getMissingConfigVariables(): string[] {
    const missing: string[] = [];
    if (!this.config.apiKey) missing.push("GOHIGHLEVEL_API_KEY");
    if (!this.config.locationId) missing.push("GOHIGHLEVEL_LOCATION_ID");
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
      throw new GoHighLevelConfigurationError(
        `GoHighLevel client unconfigured. Missing: ${this.getMissingConfigVariables().join(", ")}`
      );
    }

    const { method = "GET", body, headers: customHeaders = {} } = options;
    const url = `${this.config.baseUrl}${endpoint.startsWith("/") ? "" : "/"}${endpoint}`;

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${this.config.apiKey}`,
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
        throw new GoHighLevelAuthenticationError();
      }

      if (response.status === 429) {
        throw new GoHighLevelRateLimitError();
      }

      if (response.status === 400) {
        const errText = await response.text().catch(() => "Invalid request parameters");
        throw new GoHighLevelValidationError(errText);
      }

      if (response.status === 404) {
        throw new GoHighLevelNotFoundError();
      }

      if (!response.ok) {
        const errorText = await response.text().catch(() => "Unknown API Error");
        throw new GoHighLevelError(
          `GoHighLevel API HTTP ${response.status}: ${errorText}`,
          "GOHIGHLEVEL_API_HTTP_ERROR",
          response.status
        );
      }

      return (await response.json()) as T;
    } catch (error: unknown) {
      clearTimeout(timeoutId);

      if (error instanceof GoHighLevelError) {
        throw error;
      }

      if (error instanceof Error && error.name === "AbortError") {
        throw new GoHighLevelTimeoutError(`GoHighLevel request timed out after ${this.config.timeoutMs}ms`);
      }

      const message = error instanceof Error ? error.message : "Unknown transport error";
      throw new GoHighLevelError(`GoHighLevel request transport failure: ${message}`, "GOHIGHLEVEL_TRANSPORT_ERROR", 500);
    }
  }
}
