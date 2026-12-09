/**
 * Authentication & Role-Based Access Control Middleware
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const jwt = require('jsonwebtoken');
const config = require('../config/env');
const { UnauthorizedError, ForbiddenError } = require('../errors/AppError');

/**
 * Verifies the Bearer JWT token from the Authorization header and populates `req.user`.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token =
    typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
      ? authHeader.split(' ')[1]
      : null;

  if (!token) {
    return next(new UnauthorizedError('Authentication token missing. Please log in.'));
  }

  jwt.verify(token, config.jwtSecret, (err, decoded) => {
    if (err) {
      return next(new ForbiddenError('Invalid or expired session token. Please log in again.'));
    }
    req.user = decoded;
    return next();
  });
}

/**
 * Restricts route access to users whose role is in `allowedRoles` (or `admin`).
 * @param {...string} allowedRoles
 * @returns {import('express').RequestHandler}
 */
function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return next(new UnauthorizedError('Unauthorized user'));
    }
    if (!allowedRoles.includes(req.user.role) && req.user.role !== 'admin') {
      return next(
        new ForbiddenError(`Access denied. Requires one of [${allowedRoles.join(', ')}] role.`)
      );
    }
    return next();
  };
}

module.exports = {
  authenticateToken,
  requireRole
};
