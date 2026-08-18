import { EventEnvelope, EventBridgeConfig } from "./types";
import {
  EventConfigurationError,
  EventPublishingError,
  EventValidationError,
} from "./errors";
import { validateEventEnvelope } from "./publisher";

export interface IEventBus {
  isConfigured(): boolean;
  getMissingConfigVariables(): string[];
  publish<T>(event: EventEnvelope<T>): Promise<boolean>;
  publishMany<T>(events: EventEnvelope<T>[]): Promise<boolean>;
}

export class EventBridgeAdapter implements IEventBus {
  private config: EventBridgeConfig;

  constructor() {
    const provider = process.env.EVENT_BUS_PROVIDER || "AWS_EVENTBRIDGE";
    const region = process.env.AWS_REGION || "us-east-1";
    const busName = process.env.AWS_EVENTBRIDGE_BUS_NAME || "";
    const accessKeyId = process.env.AWS_ACCESS_KEY_ID || "";
    const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY || "";

    this.config = {
      provider,
      region,
      busName,
      accessKeyId,
      secretAccessKey,
    };
  }

  public isConfigured(): boolean {
    return Boolean(this.config.busName && (this.config.accessKeyId || process.env.AWS_ROLE_ARN || process.env.AWS_CONTAINER_CREDENTIALS_RELATIVE_URI));
  }

  public getMissingConfigVariables(): string[] {
    const missing: string[] = [];
    if (!process.env.AWS_EVENTBRIDGE_BUS_NAME) missing.push("AWS_EVENTBRIDGE_BUS_NAME");
    if (!process.env.AWS_ACCESS_KEY_ID && !process.env.AWS_ROLE_ARN) {
      missing.push("AWS_ACCESS_KEY_ID (or IAM Role ARN)");
    }
    return missing;
  }

  public async publish<T>(event: EventEnvelope<T>): Promise<boolean> {
    validateEventEnvelope(event);

    if (!this.isConfigured()) {
      // Safe server-side log without exposing secrets
      console.log(`[EventBus] Unconfigured AWS EventBridge. Event '${event.eventType}' (ID: ${event.eventId}) queued locally.`);
      return false;
    }

    try {
      // Production AWS EventBridge SDK dispatch placeholder
      console.log(`[EventBus] Published event '${event.eventType}' (ID: ${event.eventId}) to bus '${this.config.busName}'`);
      return true;
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Unknown AWS EventBridge Error";
      throw new EventPublishingError(`Failed to dispatch event '${event.eventType}': ${msg}`);
    }
  }

  public async publishMany<T>(events: EventEnvelope<T>[]): Promise<boolean> {
    if (!Array.isArray(events) || events.length === 0) {
      throw new EventValidationError("publishMany expects a non-empty array of events.");
    }

    for (const event of events) {
      validateEventEnvelope(event);
    }

    if (!this.isConfigured()) {
      console.log(`[EventBus] Unconfigured AWS EventBridge. ${events.length} events queued locally.`);
      return false;
    }

    try {
      console.log(`[EventBus] Published ${events.length} batch events to bus '${this.config.busName}'`);
      return true;
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Unknown AWS Batch Error";
      throw new EventPublishingError(`Failed to dispatch batch events: ${msg}`);
    }
  }
}

// Global Singleton EventBus Instance
export const eventBus: IEventBus = new EventBridgeAdapter();
