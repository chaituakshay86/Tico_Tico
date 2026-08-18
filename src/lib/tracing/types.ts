export interface SpanMetadata {
  correlationId?: string;
  requestId?: string;
  eventId?: string;
  route?: string;
  method?: string;
  statusCode?: number;
  operation?: string;
  integration?: string;
  [key: string]: any;
}

export interface ISpan {
  id: string;
  name: string;
  startTime: number;
  endTime?: number;
  metadata: SpanMetadata;
  error?: Error | Record<string, any>;
  addMetadata(key: string, value: any): void;
  recordError(error: unknown): void;
  end(): void;
}

export interface ITracer {
  isConfigured(): boolean;
  startSpan(name: string, metadata?: SpanMetadata): ISpan;
  createChildSpan(parentSpan: ISpan, name: string, metadata?: SpanMetadata): ISpan;
  withSpan<T>(name: string, fn: (span: ISpan) => Promise<T>, metadata?: SpanMetadata): Promise<T>;
}
