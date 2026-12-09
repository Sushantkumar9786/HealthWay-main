/**
 * HealthWay - High-Risk Patient Surveillance API Routes
 * Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const express = require('express');
const router = express.Router();
const highRiskController = require('../controllers/highRiskController');
const { asyncHandler } = require('../middleware/errorHandler');
const {
  ensurePlainBody,
  isNonEmptyString,
  assertOptionalStrings,
  validateRequest
} = require('../middleware/validate');
const { ValidationError } = require('../errors/AppError');

const validateCreatePatient = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  const { nameEn, category, assignedAsha } = body;

  if (!isNonEmptyString(nameEn) || !isNonEmptyString(category) || !isNonEmptyString(assignedAsha)) {
    throw new ValidationError(
      'Mandatory clinical fields (nameEn, category, assignedAsha) must be valid non-empty strings'
    );
  }
});

const validateLogVisit = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  const { patientId, nextScheduledDate } = body;

  if (!isNonEmptyString(patientId) || !isNonEmptyString(nextScheduledDate)) {
    throw new ValidationError('Valid patientId and nextScheduledDate strings are required');
  }
});

const validateEscalate = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  const { patientId, level } = body;

  if (!isNonEmptyString(patientId) || !isNonEmptyString(level)) {
    throw new ValidationError('Valid patientId and escalation level strings are required');
  }
  assertOptionalStrings(body, ['notes']);
});

router.get('/patients', asyncHandler(highRiskController.listPatients));
router.get('/patients/:id', asyncHandler(highRiskController.getPatientById));
router.post('/patients', validateCreatePatient, asyncHandler(highRiskController.createPatient));
router.post('/visit', validateLogVisit, asyncHandler(highRiskController.logVisit));
router.post('/escalate', validateEscalate, asyncHandler(highRiskController.escalatePatient));
router.get('/analytics', asyncHandler(highRiskController.getAnalytics));

module.exports = router;
