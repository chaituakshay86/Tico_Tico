"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoHighLevelNotFoundError = exports.GoHighLevelValidationError = exports.GoHighLevelRateLimitError = exports.GoHighLevelTimeoutError = exports.GoHighLevelAuthenticationError = exports.GoHighLevelConfigurationError = exports.GoHighLevelError = void 0;
class GoHighLevelError extends Error {
    statusCode;
    code;
    isOperational;
    constructor(message, code = "GOHIGHLEVEL_ERROR", statusCode, isOperational = true) {
        super(message);
        this.name = "GoHighLevelError";
        this.code = code;
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}
exports.GoHighLevelError = GoHighLevelError;
class GoHighLevelConfigurationError extends GoHighLevelError {
    constructor(message = "GoHighLevel API configuration is missing or invalid.") {
        super(message, "GOHIGHLEVEL_CONFIG_ERROR", 500);
    }
}
exports.GoHighLevelConfigurationError = GoHighLevelConfigurationError;
class GoHighLevelAuthenticationError extends GoHighLevelError {
    constructor(message = "GoHighLevel authentication failed.") {
        super(message, "GOHIGHLEVEL_AUTH_ERROR", 401);
    }
}
exports.GoHighLevelAuthenticationError = GoHighLevelAuthenticationError;
class GoHighLevelTimeoutError extends GoHighLevelError {
    constructor(message = "GoHighLevel API request timed out.") {
        super(message, "GOHIGHLEVEL_TIMEOUT_ERROR", 504);
    }
}
exports.GoHighLevelTimeoutError = GoHighLevelTimeoutError;
class GoHighLevelRateLimitError extends GoHighLevelError {
    constructor(message = "GoHighLevel API rate limit exceeded.") {
        super(message, "GOHIGHLEVEL_RATE_LIMIT_ERROR", 429);
    }
}
exports.GoHighLevelRateLimitError = GoHighLevelRateLimitError;
class GoHighLevelValidationError extends GoHighLevelError {
    constructor(message) {
        super(message, "GOHIGHLEVEL_VALIDATION_ERROR", 400);
    }
}
exports.GoHighLevelValidationError = GoHighLevelValidationError;
class GoHighLevelNotFoundError extends GoHighLevelError {
    constructor(message = "Requested GoHighLevel resource was not found.") {
        super(message, "GOHIGHLEVEL_NOT_FOUND", 404);
    }
}
exports.GoHighLevelNotFoundError = GoHighLevelNotFoundError;
