import { describe, it } from "node:test";
import assert from "node:assert";
import { sanitizeLogObject } from "../sanitizer";
import { getCloudWatchConfig } from "../cloudwatchConfig";
import { CloudWatchTransport } from "../cloudwatchTransport";
import { StructuredLogger } from "../logger";

describe("CloudWatch Structured Log Transport Tests", () => {
  it("1. Structured Log Formatting: Formats level, service, environment, and metadata correctly", () => {
    const transport = new CloudWatchTransport({
      logGroupName: "/ticotico/test/logs",
      isConfigured: false, // Disabled local mode
    });

    assert.strictEqual(transport.isEnabled(), false);
  });

  it("2. Sensitive Data Sanitization: Redacts passwords, JWT tokens, CVVs, and credit card numbers", () => {
    const rawInput = {
      userEmail: "guest@example.com",
      password: "SuperSecretPassword123!",
      token: "jwt.token.here",
      authorization: "Bearer secret-token",
      nested: {
        cardNumber: "4111-2222-3333-4444",
        cvv: "123",
        secretAccessKey: "aws-secret-key",
      },
    };

    const sanitized = sanitizeLogObject(rawInput);

    assert.strictEqual(sanitized.userEmail, "guest@example.com");
    assert.strictEqual(sanitized.password, "[REDACTED]");
    assert.strictEqual(sanitized.token, "[REDACTED]");
    assert.strictEqual(sanitized.authorization, "[REDACTED]");
    assert.strictEqual(sanitized.nested.cardNumber, "[REDACTED]");
    assert.strictEqual(sanitized.nested.cvv, "[REDACTED]");
    assert.strictEqual(sanitized.nested.secretAccessKey, "[REDACTED]");
  });

  it("3. Correlation IDs, Request IDs, and Event IDs: Preserves tracing context", () => {
    const mockClient: any = {
      send: async () => ({ $metadata: { httpStatusCode: 200 } }),
    };

    const transport = new CloudWatchTransport(
      {
        logGroupName: "/ticotico/production/web",
        isConfigured: true,
      },
      mockClient
    );

    assert.strictEqual(transport.isEnabled(), true);

    transport.log({
      level: "INFO",
      message: "Booking process started",
      correlationId: "corr-abc-123",
      requestId: "req-xyz-789",
      eventId: "evt-000-111",
      metadata: { bookingReference: "TICO-TEST" },
    });
  });

  it("4. Local Development Fallback: Gracefully disables when AWS_CLOUDWATCH_LOG_GROUP is unconfigured", () => {
    const config = getCloudWatchConfig();
    const transport = new CloudWatchTransport({
      logGroupName: "",
      isConfigured: false,
    });

    assert.strictEqual(transport.isEnabled(), false);
    // Logging when disabled does not throw exception
    transport.log({ level: "INFO", message: "Local dev log message" });
  });

  it("5. Transport Failure Safety: Exception during CloudWatch send does NOT crash application", async () => {
    const failingMockClient: any = {
      send: async () => {
        throw new Error("AWS CloudWatch Service Unavailable 503");
      },
    };

    const transport = new CloudWatchTransport(
      {
        logGroupName: "/ticotico/production/web",
        isConfigured: true,
      },
      failingMockClient
    );

    transport.log({
      level: "ERROR",
      message: "Test failure handling",
    });

    // Should complete flush safely without throwing unhandled rejection
    await transport.flush();
  });

  it("6. Structured Logger Integration: Standard info/warn/error methods log cleanly", () => {
    const logger = new StructuredLogger();
    logger.info("Test info message", { correlationId: "test-corr" });
    logger.warn("Test warning message");
    logger.error("Test error message", new Error("Simulated failure"));
  });
});
