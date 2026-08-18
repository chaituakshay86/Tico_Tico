import { describe, it } from "node:test";
import assert from "node:assert";
import { NoOpTracer } from "../noopTracer";
import { XRayTracerAdapter, XRaySpan } from "../xrayTracerAdapter";
import { traceApiRoute, traceDatabaseQuery, traceEventBusPublish, traceIntegrationCall } from "../tracer";

describe("AWS X-Ray Distributed Tracing Readiness Tests", () => {
  it("1. NoOpTracer Execution: Operates safely in local development without AWS credentials", async () => {
    const tracer = new NoOpTracer();
    assert.strictEqual(tracer.isConfigured(), false);

    const result = await tracer.withSpan("local-op", async (span) => {
      span.addMetadata("key", "val");
      return 42;
    });

    assert.strictEqual(result, 42);
  });

  it("2. Trace & Child Span Creation: Generates unique span IDs and parent linkage", () => {
    const tracer = new XRayTracerAdapter(true);
    assert.strictEqual(tracer.isConfigured(), true);

    const parentSpan = tracer.startSpan("POST /api/bookings", {
      correlationId: "corr-100",
      requestId: "req-200",
    });

    const childSpan = tracer.createChildSpan(parentSpan, "DB query: findProperty", {
      operation: "findUnique",
    });

    assert.strictEqual(childSpan.metadata.correlationId, "corr-100");
    assert.strictEqual(childSpan.metadata.requestId, "req-200");
    assert.strictEqual(childSpan.metadata.parentId, parentSpan.id);

    parentSpan.end();
    childSpan.end();
  });

  it("3. Correlation, Request, and Event ID Propagation: Retains trace headers", () => {
    const span = new XRaySpan("EventBus publish: booking.created", {
      correlationId: "corr-777",
      requestId: "req-888",
      eventId: "evt-999",
    });

    const header = span.getTraceHeader();
    assert.strictEqual(header.includes("Root="), true);
    assert.strictEqual(header.includes("Parent="), true);
    assert.strictEqual(span.metadata.correlationId, "corr-777");
    assert.strictEqual(span.metadata.eventId, "evt-999");
  });

  it("4. Sensitive Metadata Sanitization: Redacts passwords, tokens, and secret keys from spans", () => {
    const span = new XRaySpan("Integration Call: GHL", {
      service: "GHL",
      password: "SecretPassword123!",
      token: "bearer-token-123",
      nested: {
        cardNumber: "4111-2222-3333-4444",
      },
    });

    assert.strictEqual(span.metadata.service, "GHL");
    assert.strictEqual(span.metadata.password, "[REDACTED]");
    assert.strictEqual(span.metadata.token, "[REDACTED]");
    assert.strictEqual(span.metadata.nested.cardNumber, "[REDACTED]");
  });

  it("5. Error Recording: Records errors on spans without crashing process", async () => {
    const tracer = new XRayTracerAdapter(true);

    try {
      await tracer.withSpan("Failing Operation", async (span) => {
        throw new Error("Simulated backend database error");
      });
      assert.fail("Should have rethrown error");
    } catch (err: any) {
      assert.strictEqual(err.message, "Simulated backend database error");
    }
  });

  it("6. Tracing Boundary Helpers: Wraps API routes, DB, EventBus, and Integration adapters", async () => {
    // API route boundary
    const apiRes = await traceApiRoute("/api/bookings", "POST", async () => "api-ok");
    assert.strictEqual(apiRes, "api-ok");

    // Database query boundary
    const dbRes = await traceDatabaseQuery("findUniqueProperty", async () => ({ id: "p-1" }));
    assert.strictEqual(dbRes.id, "p-1");

    // EventBus boundary
    const ebRes = await traceEventBusPublish("booking.created", "evt-1", "corr-1", async () => true);
    assert.strictEqual(ebRes, true);

    // Integration boundary
    const intRes = await traceIntegrationCall("CloudBeds", "createReservation", async () => "res-100");
    assert.strictEqual(intRes, "res-100");
  });
});
