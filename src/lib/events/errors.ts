export class EventSystemError extends Error {
  public readonly statusCode?: number;
  public readonly code: string;
  public readonly isOperational: boolean;

  constructor(message: string, code: string = "EVENT_SYSTEM_ERROR", statusCode?: number, isOperational: boolean = true) {
    super(message);
    this.name = "EventSystemError";
    this.code = code;
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class EventConfigurationError extends EventSystemError {
  constructor(message: string = "AWS EventBridge configuration is missing or invalid.") {
    super(message, "EVENT_CONFIG_ERROR", 500);
  }
}

export class EventValidationError extends EventSystemError {
  constructor(message: string) {
    super(message, "EVENT_VALIDATION_ERROR", 400);
  }
}

export class EventAuthenticationError extends EventSystemError {
  constructor(message: string = "AWS EventBridge authentication failed.") {
    super(message, "EVENT_AUTH_ERROR", 401);
  }
}

export class EventPublishingError extends EventSystemError {
  constructor(message: string = "Failed to publish domain event to EventBridge.") {
    super(message, "EVENT_PUBLISH_ERROR", 500);
  }
}
