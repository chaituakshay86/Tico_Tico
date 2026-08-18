import { DomainEvent } from "./types/domainEvents";

export interface IEventPublisher {
  publish<T>(event: DomainEvent<T>): Promise<boolean>;
  publishBatch<T>(events: DomainEvent<T>[]): Promise<boolean>;
}
