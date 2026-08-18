export class GoHighLevelError extends Error {
  public readonly statusCode?: number;
  public readonly code: string;
  public readonly isOperational: boolean;

  constructor(message: string, code: string = "GOHIGHLEVEL_ERROR", statusCode?: number, isOperational: boolean = true) {
    super(message);
    this.name = "GoHighLevelError";
    this.code = code;
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class GoHighLevelConfigurationError extends GoHighLevelError {
  constructor(message: string = "GoHighLevel API configuration is missing or invalid.") {
    super(message, "GOHIGHLEVEL_CONFIG_ERROR", 500);
  }
}

export class GoHighLevelAuthenticationError extends GoHighLevelError {
  constructor(message: string = "GoHighLevel authentication failed.") {
    super(message, "GOHIGHLEVEL_AUTH_ERROR", 401);
  }
}

export class GoHighLevelTimeoutError extends GoHighLevelError {
  constructor(message: string = "GoHighLevel API request timed out.") {
    super(message, "GOHIGHLEVEL_TIMEOUT_ERROR", 504);
  }
}

export class GoHighLevelRateLimitError extends GoHighLevelError {
  constructor(message: string = "GoHighLevel API rate limit exceeded.") {
    super(message, "GOHIGHLEVEL_RATE_LIMIT_ERROR", 429);
  }
}

export class GoHighLevelValidationError extends GoHighLevelError {
  constructor(message: string) {
    super(message, "GOHIGHLEVEL_VALIDATION_ERROR", 400);
  }
}

export class GoHighLevelNotFoundError extends GoHighLevelError {
  constructor(message: string = "Requested GoHighLevel resource was not found.") {
    super(message, "GOHIGHLEVEL_NOT_FOUND", 404);
  }
}
