import "server-only";
import { CloudWatchLogsClient, PutLogEventsCommand } from "@aws-sdk/client-cloudwatch-logs";
import { getCloudWatchConfig, CloudWatchLoggingConfig } from "./cloudwatchConfig";
import { sanitizeLogObject } from "./sanitizer";

export interface LogEventPayload {
  level: "INFO" | "WARN" | "ERROR" | "DEBUG";
  message: string;
  correlationId?: string;
  requestId?: string;
  eventId?: string;
  userId?: string;
  route?: string;
  method?: string;
  statusCode?: number;
  duration?: number;
  metadata?: Record<string, any>;
  error?: Error | Record<string, any>;
}

export class CloudWatchTransport {
  private client: CloudWatchLogsClient | null = null;
  private config: CloudWatchLoggingConfig;
  private queue: Array<{ timestamp: number; message: string }> = [];
  private maxBatchSize = 50;
  private flushIntervalMs = 3000;
  private timer: NodeJS.Timeout | null = null;
  private isProcessing = false;

  constructor(customConfig?: Partial<CloudWatchLoggingConfig>, customClient?: CloudWatchLogsClient | null) {
    this.config = { ...getCloudWatchConfig(), ...customConfig };

    if (customClient !== undefined) {
      this.client = customClient;
    } else if (typeof window === "undefined" && this.config.isConfigured) {
      try {
        this.client = new CloudWatchLogsClient({ region: this.config.region });
      } catch (err) {
        console.warn("[CloudWatchTransport] Initializing client failed; disabled transport:", err);
        this.client = null;
      }
    }
  }

  public isEnabled(): boolean {
    return Boolean(this.client && this.config.isConfigured);
  }

  public log(payload: LogEventPayload): void {
    const sanitizedMetadata = sanitizeLogObject(payload.metadata || {});
    const sanitizedError = payload.error instanceof Error
      ? { name: payload.error.name, message: payload.error.message, stack: payload.error.stack }
      : sanitizeLogObject(payload.error || undefined);

    const logRecord = {
      timestamp: new Date().toISOString(),
      level: payload.level,
      service: this.config.serviceName,
      environment: this.config.environment,
      correlationId: payload.correlationId,
      requestId: payload.requestId,
      eventId: payload.eventId,
      userId: payload.userId,
      route: payload.route,
      method: payload.method,
      statusCode: payload.statusCode,
      duration: payload.duration,
      message: payload.message,
      metadata: sanitizedMetadata,
      error: sanitizedError,
    };

    if (!this.isEnabled()) {
      // Local development or unconfigured environment: Gracefully skips AWS dispatch
      return;
    }

    this.queue.push({
      timestamp: Date.now(),
      message: JSON.stringify(logRecord),
    });

    if (this.queue.length >= this.maxBatchSize) {
      this.flush().catch(() => {});
    } else if (!this.timer) {
      this.timer = setTimeout(() => {
        this.timer = null;
        this.flush().catch(() => {});
      }, this.flushIntervalMs);
    }
  }

  public async flush(): Promise<void> {
    if (!this.isEnabled() || this.queue.length === 0 || this.isProcessing) return;

    this.isProcessing = true;
    const batch = this.queue.splice(0, this.maxBatchSize);

    try {
      const command = new PutLogEventsCommand({
        logGroupName: this.config.logGroupName,
        logStreamName: this.config.logStreamName,
        logEvents: batch,
      });

      await this.client!.send(command);
    } catch (err) {
      // Non-fatal error handling: Safely output transport failure without crashing or throwing
      console.error(
        "[CloudWatchTransport] Non-fatal CloudWatch dispatch error:",
        err instanceof Error ? err.message : err
      );
    } finally {
      this.isProcessing = false;
    }
  }
}

export const cloudWatchTransport = new CloudWatchTransport();
