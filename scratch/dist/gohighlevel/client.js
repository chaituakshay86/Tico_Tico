"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoHighLevelClient = void 0;
const ghlConfig_1 = require("./ghlConfig");
const errors_1 = require("./errors");
class GoHighLevelClient {
    config;
    constructor(customConfig) {
        const ghlConfig = (0, ghlConfig_1.getGhlConfig)();
        this.config = {
            baseUrl: customConfig?.baseUrl || ghlConfig.apiUrl,
            apiKey: customConfig?.apiKey ?? ghlConfig.apiKey,
            locationId: customConfig?.locationId ?? ghlConfig.locationId,
            timeoutMs: customConfig?.timeoutMs ?? ghlConfig.timeoutMs,
        };
    }
    isConfigured() {
        return Boolean(this.config.baseUrl && this.config.apiKey && this.config.locationId);
    }
    getMissingConfigVariables() {
        const missing = [];
        if (!this.config.apiKey)
            missing.push("GOHIGHLEVEL_API_KEY");
        if (!this.config.locationId)
            missing.push("GOHIGHLEVEL_LOCATION_ID");
        return missing;
    }
    async request(endpoint, options = {}) {
        if (!this.isConfigured()) {
            throw new errors_1.GoHighLevelConfigurationError(`GoHighLevel client unconfigured. Missing: ${this.getMissingConfigVariables().join(", ")}`);
        }
        const { method = "GET", body, headers: customHeaders = {} } = options;
        const url = `${this.config.baseUrl}${endpoint.startsWith("/") ? "" : "/"}${endpoint}`;
        const headers = {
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
                throw new errors_1.GoHighLevelAuthenticationError();
            }
            if (response.status === 429) {
                throw new errors_1.GoHighLevelRateLimitError();
            }
            if (response.status === 400) {
                const errText = await response.text().catch(() => "Invalid request parameters");
                throw new errors_1.GoHighLevelValidationError(errText);
            }
            if (response.status === 404) {
                throw new errors_1.GoHighLevelNotFoundError();
            }
            if (!response.ok) {
                const errorText = await response.text().catch(() => "Unknown API Error");
                throw new errors_1.GoHighLevelError(`GoHighLevel API HTTP ${response.status}: ${errorText}`, "GOHIGHLEVEL_API_HTTP_ERROR", response.status);
            }
            return (await response.json());
        }
        catch (error) {
            clearTimeout(timeoutId);
            if (error instanceof errors_1.GoHighLevelError) {
                throw error;
            }
            if (error instanceof Error && error.name === "AbortError") {
                throw new errors_1.GoHighLevelTimeoutError(`GoHighLevel request timed out after ${this.config.timeoutMs}ms`);
            }
            const message = error instanceof Error ? error.message : "Unknown transport error";
            throw new errors_1.GoHighLevelError(`GoHighLevel request transport failure: ${message}`, "GOHIGHLEVEL_TRANSPORT_ERROR", 500);
        }
    }
}
exports.GoHighLevelClient = GoHighLevelClient;
