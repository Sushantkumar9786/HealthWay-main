/**
 * Structured Request Logging & Correlation ID Middleware
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const crypto = require('crypto');
const config = require('../config/env');

/**
 * Attaches an `X-Request-Id` header and logs request completion latency cleanly.
 * Logging is suppressed when `NODE_ENV=test` to keep test output clean.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
function requestLogger(req, res, next) {
  const incomingId = req.headers['x-request-id'];
  const requestId =
    typeof incomingId === 'string' && incomingId.trim()
      ? incomingId.trim()
      : crypto.randomUUID();

  req.requestId = requestId;
  res.setHeader('X-Request-Id', requestId);

  const startedAt = process.hrtime.bigint();

  res.on('finish', () => {
    if (config.isTest) {
      return;
    }
    const elapsedNs = process.hrtime.bigint() - startedAt;
    const durationMs = Math.round((Number(elapsedNs) / 1e6) * 100) / 100;
    console.log(
      JSON.stringify({
        level: res.statusCode >= 500 ? 'error' : res.statusCode >= 400 ? 'warn' : 'info',
        requestId,
        method: req.method,
        url: req.originalUrl,
        status: res.statusCode,
        durationMs
      })
    );
  });

  next();
}

module.exports = requestLogger;
