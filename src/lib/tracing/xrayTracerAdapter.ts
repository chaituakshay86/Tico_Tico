import { ISpan, ITracer, SpanMetadata } from "./types";
import { NoOpTracer } from "./noopTracer";
import { sanitizeLogObject } from "@/lib/logging/sanitizer";

export class XRaySpan implements ISpan {
  public id: string;
  public traceId: string;
  public name: string;
  public startTime: number;
  public endTime?: number;
  public metadata: SpanMetadata;
  public error?: Error | Record<string, any>;

  constructor(name: string, metadata: SpanMetadata = {}, parentTraceId?: string) {
    this.id = Math.random().toString(16).substring(2, 18).padStart(16, "0");
    const nowHex = Math.floor(Date.now() / 1000).toString(16);
    const randHex = Math.random().toString(16).substring(2, 26).padStart(24, "0");
    this.traceId = parentTraceId || `1-${nowHex}-${randHex}`;

    this.name = name;
    this.startTime = Date.now();
    this.metadata = sanitizeLogObject(metadata);
  }

  public addMetadata(key: string, value: any): void {
    const sanitizedVal = sanitizeLogObject({ [key]: value })[key];
    this.metadata[key] = sanitizedVal;
  }

  public recordError(error: unknown): void {
    if (error instanceof Error) {
      this.error = { name: error.name, message: error.message };
    } else {
      this.error = { message: String(error) };
    }
  }

  public end(): void {
    this.endTime = Date.now();
  }

  public getTraceHeader(): string {
    return `Root=${this.traceId};Parent=${this.id};Sampled=1`;
  }
}

export class XRayTracerAdapter implements ITracer {
  private fallback: ITracer;
  private configured: boolean;

  constructor(forceConfigured?: boolean) {
    this.fallback = new NoOpTracer();
    const daemonAddress = process.env.AWS_XRAY_DAEMON_ADDRESS || "";
    const tracingName = process.env.AWS_XRAY_TRACING_NAME || "";
    this.configured = forceConfigured ?? Boolean(daemonAddress || tracingName);
  }

  public isConfigured(): boolean {
    return this.configured;
  }

  public startSpan(name: string, metadata?: SpanMetadata): ISpan {
    if (!this.isConfigured()) {
      return this.fallback.startSpan(name, metadata);
    }
    return new XRaySpan(name, metadata);
  }

  public createChildSpan(parentSpan: ISpan, name: string, metadata?: SpanMetadata): ISpan {
    if (!this.isConfigured()) {
      return this.fallback.createChildSpan(parentSpan, name, metadata);
    }

    const parentTraceId = (parentSpan as XRaySpan).traceId;
    const combinedMetadata = {
      ...parentSpan.metadata,
      parentId: parentSpan.id,
      ...metadata,
    };
    return new XRaySpan(name, combinedMetadata, parentTraceId);
  }

  public async withSpan<T>(
    name: string,
    fn: (span: ISpan) => Promise<T>,
    metadata?: SpanMetadata
  ): Promise<T> {
    const span = this.startSpan(name, metadata);
    try {
      const result = await fn(span);
      return result;
    } catch (err) {
      span.recordError(err);
      throw err;
    } finally {
      span.end();
    }
  }
}
