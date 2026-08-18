export class GoogleBusinessProfileError extends Error {
  public readonly statusCode?: number;
  public readonly code: string;
  public readonly isOperational: boolean;

  constructor(message: string, code: string = "GOOGLE_BUSINESS_PROFILE_ERROR", statusCode?: number, isOperational: boolean = true) {
    super(message);
    this.name = "GoogleBusinessProfileError";
    this.code = code;
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class GoogleBusinessProfileConfigurationError extends GoogleBusinessProfileError {
  constructor(message: string = "Google Business Profile API configuration is missing or invalid.") {
    super(message, "GOOGLE_CONFIG_ERROR", 500);
  }
}

export class GoogleBusinessProfileAuthenticationError extends GoogleBusinessProfileError {
  constructor(message: string = "Google Business Profile OAuth authentication failed.") {
    super(message, "GOOGLE_AUTH_ERROR", 401);
  }
}

export class GoogleBusinessProfileRateLimitError extends GoogleBusinessProfileError {
  constructor(message: string = "Google Business Profile API rate limit exceeded.") {
    super(message, "GOOGLE_RATE_LIMIT_ERROR", 429);
  }
}

export class GoogleBusinessProfileTimeoutError extends GoogleBusinessProfileError {
  constructor(message: string = "Google Business Profile API request timed out.") {
    super(message, "GOOGLE_TIMEOUT_ERROR", 504);
  }
}

export class GoogleBusinessProfileValidationError extends GoogleBusinessProfileError {
  constructor(message: string) {
    super(message, "GOOGLE_VALIDATION_ERROR", 400);
  }
}

export class GoogleBusinessProfileNotFoundError extends GoogleBusinessProfileError {
  constructor(message: string = "Requested Google Business Profile resource was not found.") {
    super(message, "GOOGLE_NOT_FOUND", 404);
  }
}
