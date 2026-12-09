/**
 * HealthWay - Emergency 108 Dispatch & Telemetry Express Routes
 * Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const express = require('express');
const router = express.Router();
const emergencyController = require('../controllers/emergencyController');
const { asyncHandler } = require('../middleware/errorHandler');
const {
  ensurePlainBody,
  isPlainObject,
  isNonEmptyString,
  assertOptionalStrings,
  validateRequest
} = require('../middleware/validate');
const { ValidationError } = require('../errors/AppError');

const validateDispatch = validateRequest((req) => {
  const body = ensurePlainBody(req.body, true);
  req.body = body;

  assertOptionalStrings(body, ['emergencyId', 'timestamp']);

  if (body.type !== undefined && body.type !== null && !isNonEmptyString(body.type)) {
    throw new ValidationError('type must be a non-empty string when provided.');
  }
  if (body.location !== undefined && body.location !== null && !isPlainObject(body.location)) {
    throw new ValidationError('location must be a plain object when provided.');
  }
  if (body.patient !== undefined && body.patient !== null && !isPlainObject(body.patient)) {
    throw new ValidationError('patient must be a plain object when provided.');
  }
});

const validateCancel = validateRequest((req) => {
  const body = ensurePlainBody(req.body, true);
  req.body = body;
  assertOptionalStrings(body, ['reason']);
});

router.post('/dispatch', validateDispatch, asyncHandler(emergencyController.dispatchEmergency));
router.get('/track/:emergencyId', asyncHandler(emergencyController.trackEmergency));
router.post('/cancel/:emergencyId', validateCancel, asyncHandler(emergencyController.cancelEmergency));
router.get('/contacts', asyncHandler(emergencyController.getContacts));

module.exports = router;
