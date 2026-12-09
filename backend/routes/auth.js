/**
 * Authentication & Authorization Express Routes
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticateToken, requireRole } = require('../middleware/authMiddleware');
const { asyncHandler } = require('../middleware/errorHandler');
const {
  ensurePlainBody,
  isNonEmptyString,
  assertOptionalStrings,
  validateRequest
} = require('../middleware/validate');
const { ValidationError } = require('../errors/AppError');
const { UserRoleEnum } = require('../models/User');

const validateLogin = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  const { username, password } = body;
  if (!isNonEmptyString(username) || !isNonEmptyString(password)) {
    throw new ValidationError(
      'Both username and password are required and must be valid non-empty strings.'
    );
  }
});

const validateSignup = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  const { username, password, role, name } = body;

  if (typeof username !== 'string' || username.trim().length < 3) {
    throw new ValidationError('Username is required and must be a string of at least 3 characters.');
  }
  if (typeof password !== 'string' || password.trim().length < 6) {
    throw new ValidationError('Password is required and must be a string of at least 6 characters.');
  }
  if (typeof name !== 'string' || name.trim().length < 2) {
    throw new ValidationError('Full name is required and must be a string of at least 2 characters.');
  }
  if (typeof role !== 'string' || !UserRoleEnum.includes(role)) {
    throw new ValidationError(`Valid role is required: [${UserRoleEnum.join(', ')}]`);
  }

  assertOptionalStrings(body, [
    'phone',
    'email',
    'village',
    'subCentre',
    'facility',
    'designation',
    'abhaId',
    'registrationNo'
  ]);
});

const validatePermissionCheck = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  const { role, portalPath, permission } = body;

  if (!isNonEmptyString(role) || !UserRoleEnum.includes(role.trim())) {
    throw new ValidationError(`Valid role is required: [${UserRoleEnum.join(', ')}]`);
  }
  if (!isNonEmptyString(portalPath)) {
    throw new ValidationError('Valid non-empty portalPath string is required.');
  }
  if (permission !== undefined && permission !== null && !isNonEmptyString(permission)) {
    throw new ValidationError('Permission must be a non-empty string when provided.');
  }
});

router.post('/login', validateLogin, asyncHandler(authController.login));
router.post('/signup', validateSignup, asyncHandler(authController.signup));
router.get('/me', asyncHandler(authController.getMe));
router.get('/users', asyncHandler(authController.listUsers));
router.post('/verify-permission', validatePermissionCheck, asyncHandler(authController.verifyPermission));

module.exports = {
  router,
  authenticateToken,
  requireRole
};
