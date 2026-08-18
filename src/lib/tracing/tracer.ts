import { ITracer, ISpan, SpanMetadata } from "./types";
import { XRayTracerAdapter } from "./xrayTracerAdapter";
import { NoOpTracer } from "./noopTracer";

const xrayAdapter = new XRayTracerAdapter();
export const tracer: ITracer = xrayAdapter.isConfigured() ? xrayAdapter : new NoOpTracer();

/**
 * Tracing Boundary Wrapper for API Routes
 */
export async function traceApiRoute<T>(
  route: string,
  method: string,
  handler: (span: ISpan) => Promise<T>,
  metadata: SpanMetadata = {}
): Promise<T> {
  const spanName = `API ${method} ${route}`;
  return tracer.withSpan(
    spanName,
    async (span) => {
      try {
        const res = await handler(span);
        return res;
      } catch (err) {
        span.recordError(err);
        throw err;
      }
    },
    { route, method, ...metadata }
  );
}

/**
 * Tracing Boundary Wrapper for Database Queries (Prisma)
 */
export async function traceDatabaseQuery<T>(
  operation: string,
  queryFn: (span: ISpan) => Promise<T>,
  metadata: SpanMetadata = {}
): Promise<T> {
  const spanName = `DB Query: ${operation}`;
  return tracer.withSpan(spanName, queryFn, { operation, ...metadata });
}

/**
 * Tracing Boundary Wrapper for EventBus Publishing
 */
export async function traceEventBusPublish<T>(
  eventType: string,
  eventId: string,
  correlationId: string,
  publishFn: (span: ISpan) => Promise<T>
): Promise<T> {
  const spanName = `EventBus Publish: ${eventType}`;
  return tracer.withSpan(spanName, publishFn, {
    eventType,
    eventId,
    correlationId,
  });
}

/**
 * Tracing Boundary Wrapper for External Integration Adapters
 */
export async function traceIntegrationCall<T>(
  integrationName: string,
  operationName: string,
  callFn: (span: ISpan) => Promise<T>,
  metadata: SpanMetadata = {}
): Promise<T> {
  const spanName = `Integration ${integrationName}.${operationName}`;
  return tracer.withSpan(spanName, callFn, {
    integration: integrationName,
    operation: operationName,
    ...metadata,
  });
}
