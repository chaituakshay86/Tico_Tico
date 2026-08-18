import { sanitizeLogObject } from "./sanitizer";
import { cloudWatchTransport, LogEventPayload } from "./cloudwatchTransport";

export class StructuredLogger {
  private formatConsoleOutput(level: string, message: string, meta?: any): string {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level}] ${message} ${meta ? JSON.stringify(sanitizeLogObject(meta)) : ""}`;
  }

  public info(message: string, meta?: Partial<LogEventPayload>): void {
    const payload: LogEventPayload = {
      level: "INFO",
      message,
      ...meta,
    };
    console.log(this.formatConsoleOutput("INFO", message, meta));
    cloudWatchTransport.log(payload);
  }

  public warn(message: string, meta?: Partial<LogEventPayload>): void {
    const payload: LogEventPayload = {
      level: "WARN",
      message,
      ...meta,
    };
    console.warn(this.formatConsoleOutput("WARN", message, meta));
    cloudWatchTransport.log(payload);
  }

  public error(message: string, error?: unknown, meta?: Partial<LogEventPayload>): void {
    const errObj = error instanceof Error ? error : (error as any);
    const payload: LogEventPayload = {
      level: "ERROR",
      message,
      error: errObj,
      ...meta,
    };
    console.error(this.formatConsoleOutput("ERROR", message, { error: errObj, ...meta }));
    cloudWatchTransport.log(payload);
  }

  public debug(message: string, meta?: Partial<LogEventPayload>): void {
    if (process.env.NODE_ENV !== "production") {
      const payload: LogEventPayload = {
        level: "DEBUG",
        message,
        ...meta,
      };
      console.debug(this.formatConsoleOutput("DEBUG", message, meta));
      cloudWatchTransport.log(payload);
    }
  }
}

export const logger = new StructuredLogger();
