export class PaymentIntegrationError extends Error {
  public readonly statusCode?: number;
  public readonly code: string;
  public readonly isOperational: boolean;

  constructor(message: string, code: string = "PAYMENT_INTEGRATION_ERROR", statusCode?: number, isOperational: boolean = true) {
    super(message);
    this.name = "PaymentIntegrationError";
    this.code = code;
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class PaymentConfigurationError extends PaymentIntegrationError {
  constructor(message: string = "Payment provider configuration is missing or invalid.") {
    super(message, "PAYMENT_CONFIG_ERROR", 500);
  }
}

export class PaymentAuthenticationError extends PaymentIntegrationError {
  constructor(message: string = "Payment provider authentication failed.") {
    super(message, "PAYMENT_AUTH_ERROR", 401);
  }
}

export class PaymentValidationError extends PaymentIntegrationError {
  constructor(message: string) {
    super(message, "PAYMENT_VALIDATION_ERROR", 400);
  }
}

export class PaymentTimeoutError extends PaymentIntegrationError {
  constructor(message: string = "Payment provider API request timed out.") {
    super(message, "PAYMENT_TIMEOUT_ERROR", 504);
  }
}

export class PaymentNotFoundError extends PaymentIntegrationError {
  constructor(message: string = "Requested payment intent or transaction was not found.") {
    super(message, "PAYMENT_NOT_FOUND", 404);
  }
}

export class PaymentWebhookError extends PaymentIntegrationError {
  constructor(message: string = "Payment webhook signature verification failed.") {
    super(message, "PAYMENT_WEBHOOK_ERROR", 400);
  }
}
