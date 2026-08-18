import { ISpan, ITracer, SpanMetadata } from "./types";

export class NoOpSpan implements ISpan {
  public id: string;
  public name: string;
  public startTime: number;
  public endTime?: number;
  public metadata: SpanMetadata;
  public error?: Error | Record<string, any>;

  constructor(name: string, metadata: SpanMetadata = {}) {
    this.id = `noop-${Math.random().toString(36).substring(2, 9)}`;
    this.name = name;
    this.startTime = Date.now();
    this.metadata = metadata;
  }

  public addMetadata(key: string, value: any): void {
    this.metadata[key] = value;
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
}

export class NoOpTracer implements ITracer {
  public isConfigured(): boolean {
    return false;
  }

  public startSpan(name: string, metadata?: SpanMetadata): ISpan {
    return new NoOpSpan(name, metadata);
  }

  public createChildSpan(parentSpan: ISpan, name: string, metadata?: SpanMetadata): ISpan {
    const combinedMetadata = {
      ...parentSpan.metadata,
      parentId: parentSpan.id,
      ...metadata,
    };
    return new NoOpSpan(name, combinedMetadata);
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
