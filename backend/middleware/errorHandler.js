/**
 * Centralized Express Error Handling & Async Wrapper Middleware
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const config = require('../config/env');
const { AppError, NotFoundError } = require('../errors/AppError');

/**
 * Wraps async route/controller handlers so rejected promises forward to Express error middleware.
 * @param {Function} fn - Express route handler `(req, res, next) => Promise<unknown> | unknown`
 * @returns {Function} Wrapped Express middleware
 */
function asyncHandler(fn) {
  return function wrappedHandler(req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

/**
 * Middleware for unmatched `/api/*` endpoints.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
function notFoundHandler(req, res, next) {
  next(new NotFoundError(`HealthWay API route not found: [${req.method}] ${req.originalUrl}`));
}

/**
 * Global Express error handler producing canonical JSON error responses without stack trace leakage.
 * @param {Error} err
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  // Handle malformed JSON payloads cleanly as 400 ValidationError
  if (err && (err.type === 'entity.parse.failed' || (err instanceof SyntaxError && err.status === 400))) {
    return res.status(400).json({
      success: false,
      error: 'Malformed JSON request payload.',
      code: 'VALIDATION_ERROR',
      details: []
    });
  }

  const isOperational = err instanceof AppError || Boolean(err && err.isOperational);
  const statusCode = isOperational
    ? err.statusCode || err.status || 400
    : err && Number.isInteger(err.statusCode)
      ? err.statusCode
      : 500;

  const codeMap = {
    400: 'VALIDATION_ERROR',
    401: 'UNAUTHORIZED',
    403: 'FORBIDDEN',
    404: 'NOT_FOUND',
    409: 'CONFLICT'
  };

  const code = (isOperational && err.code) || codeMap[statusCode] || 'INTERNAL_ERROR';
  const details = isOperational && Array.isArray(err.details) ? err.details : [];

  if (!isOperational || statusCode >= 500) {
    if (!config.isTest) {
      console.error('[HealthWay Server Error]:', err && (err.stack || err.message || err));
    }
  }

  const message =
    statusCode >= 500 && !isOperational && config.isProduction
      ? 'Internal Server Error'
      : (err && err.message) || 'Internal Server Error';

  return res.status(statusCode).json({
    success: false,
    error: message,
    code,
    details
  });
}

module.exports = {
  asyncHandler,
  notFoundHandler,
  errorHandler
};
