import { IEventPublisher } from "./IEventPublisher";
import { DomainEvent } from "./types/domainEvents";

export class DevelopmentEventPublisher implements IEventPublisher {
  async publish<T>(event: DomainEvent<T>): Promise<boolean> {
    if (process.env.NODE_ENV === "development") {
      // Safe development logging without exposing sensitive data
      console.log(`[EventPublisher:Dev] Event Published: ${event.eventType} (EntityID: ${event.entityId})`);
    }
    return true;
  }

  async publishBatch<T>(events: DomainEvent<T>[]): Promise<boolean> {
    for (const event of events) {
      await this.publish(event);
    }
    return true;
  }
}

export const eventPublisher: IEventPublisher = new DevelopmentEventPublisher();
