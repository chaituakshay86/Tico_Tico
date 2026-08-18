export class CloudBedsError extends Error {
  public readonly statusCode?: number;
  public readonly code: string;
  public readonly isOperational: boolean;

  constructor(message: string, code: string = "CLOUDBEDS_ERROR", statusCode?: number, isOperational: boolean = true) {
    super(message);
    this.name = "CloudBedsError";
    this.code = code;
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class CloudBedsConfigurationError extends CloudBedsError {
  constructor(message: string = "CloudBeds API configuration is missing or invalid.") {
    super(message, "CLOUDBEDS_CONFIG_ERROR", 500);
  }
}

export class CloudBedsAuthenticationError extends CloudBedsError {
  constructor(message: string = "CloudBeds authentication failed.") {
    super(message, "CLOUDBEDS_AUTH_ERROR", 401);
  }
}

export class CloudBedsTimeoutError extends CloudBedsError {
  constructor(message: string = "CloudBeds API request timed out.") {
    super(message, "CLOUDBEDS_TIMEOUT_ERROR", 504);
  }
}

export class CloudBedsValidationError extends CloudBedsError {
  constructor(message: string) {
    super(message, "CLOUDBEDS_VALIDATION_ERROR", 400);
  }
}

export class CloudBedsNotFoundError extends CloudBedsError {
  constructor(message: string = "Requested CloudBeds resource was not found.") {
    super(message, "CLOUDBEDS_NOT_FOUND", 404);
  }
}
