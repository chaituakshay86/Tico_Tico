import { EventEnvelope, DomainEventType } from "./types";
import { EventValidationError } from "./errors";

/**
 * Generates a standard UUID v4 string for event IDs or correlation IDs.
 */
export function generateEventId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  // Fallback RFC4122 v4 UUID generator
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * Constructs a fully formatted, valid EventEnvelope for a domain event.
 */
export function createEventEnvelope<T>(
  eventType: DomainEventType,
  payload: T,
  options: {
    source?: string;
    correlationId?: string;
    eventVersion?: string;
  } = {}
): EventEnvelope<T> {
  return {
    eventId: generateEventId(),
    eventType,
    eventVersion: options.eventVersion || "1.0",
    occurredAt: new Date().toISOString(),
    source: options.source || "ticotico.platform",
    correlationId: options.correlationId || generateEventId(),
    payload,
  };
}

/**
 * Validates standard EventEnvelope metadata and structure.
 */
export function validateEventEnvelope<T>(event: EventEnvelope<T>): boolean {
  if (!event || typeof event !== "object") {
    throw new EventValidationError("Event must be a valid object.");
  }

  if (!event.eventId || typeof event.eventId !== "string") {
    throw new EventValidationError("Event must contain a valid eventId.");
  }

  if (!event.eventType || typeof event.eventType !== "string") {
    throw new EventValidationError("Event must contain a valid eventType.");
  }

  if (!event.eventVersion || typeof event.eventVersion !== "string") {
    throw new EventValidationError("Event must contain an eventVersion string.");
  }

  if (!event.occurredAt || isNaN(Date.parse(event.occurredAt))) {
    throw new EventValidationError("Event must contain a valid ISO occurredAt timestamp.");
  }

  if (!event.source || typeof event.source !== "string") {
    throw new EventValidationError("Event must contain a valid source string.");
  }

  if (!event.correlationId || typeof event.correlationId !== "string") {
    throw new EventValidationError("Event must contain a valid correlationId string.");
  }

  if (event.payload === undefined || event.payload === null) {
    throw new EventValidationError("Event must contain a non-null payload.");
  }

  return true;
}
