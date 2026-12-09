/**
 * Centralized Operational Error Hierarchy
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

/**
 * Base operational error for predictable HTTP error responses.
 */
class AppError extends Error {
  /**
   * @param {string} message - Human-readable error message.
   * @param {number} [statusCode=500] - HTTP status code.
   * @param {string} [code='INTERNAL_ERROR'] - Machine-readable error code.
   * @param {Array<unknown>} [details=[]] - Optional structured validation or error details.
   */
  constructor(message, statusCode = 500, code = 'INTERNAL_ERROR', details = []) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.status = statusCode;
    this.code = code;
    this.details = Array.isArray(details) ? details : [];
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * HTTP 400 Validation Error.
 */
class ValidationError extends AppError {
  /**
   * @param {string} [message='Validation failed']
   * @param {Array<unknown>} [details=[]]
   */
  constructor(message = 'Validation failed', details = []) {
    super(message, 400, 'VALIDATION_ERROR', details);
  }
}

/**
 * HTTP 401 Unauthorized Error.
 */
class UnauthorizedError extends AppError {
  /**
   * @param {string} [message='Authentication required']
   * @param {Array<unknown>} [details=[]]
   */
  constructor(message = 'Authentication required', details = []) {
    super(message, 401, 'UNAUTHORIZED', details);
  }
}

/**
 * HTTP 403 Forbidden Error.
 */
class ForbiddenError extends AppError {
  /**
   * @param {string} [message='Access denied']
   * @param {Array<unknown>} [details=[]]
   */
  constructor(message = 'Access denied', details = []) {
    super(message, 403, 'FORBIDDEN', details);
  }
}

/**
 * HTTP 404 Not Found Error.
 */
class NotFoundError extends AppError {
  /**
   * @param {string} [message='Resource not found']
   * @param {Array<unknown>} [details=[]]
   */
  constructor(message = 'Resource not found', details = []) {
    super(message, 404, 'NOT_FOUND', details);
  }
}

/**
 * HTTP 409 Conflict Error.
 */
class ConflictError extends AppError {
  /**
   * @param {string} [message='Resource conflict']
   * @param {Array<unknown>} [details=[]]
   */
  constructor(message = 'Resource conflict', details = []) {
    super(message, 409, 'CONFLICT', details);
  }
}

module.exports = {
  AppError,
  ValidationError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError,
  ConflictError
};
