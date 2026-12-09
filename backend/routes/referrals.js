/**
 * HealthWay - Referral Pipeline Express Routes
 * Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const express = require('express');
const router = express.Router();
const referralController = require('../controllers/referralController');
const referralService = require('../services/referralService');
const { asyncHandler } = require('../middleware/errorHandler');
const {
  ensurePlainBody,
  isNonEmptyString,
  assertOptionalStrings,
  validateRequest
} = require('../middleware/validate');
const { ValidationError } = require('../errors/AppError');

const validateCreateReferral = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  if (!isNonEmptyString(body.patientNameEn) && !isNonEmptyString(body.name)) {
    throw new ValidationError('A non-empty string for patientNameEn or name is required.');
  }

  assertOptionalStrings(body, [
    'patientId',
    'age',
    'gender',
    'conditionEn',
    'condition',
    'sourceFacility',
    'sourceDoctor',
    'targetHospital',
    'targetDepartment',
    'notes'
  ]);

  if (body.urgency !== undefined && body.urgency !== null) {
    if (
      typeof body.urgency !== 'string' ||
      !referralService.URGENCY_LEVELS.includes(body.urgency.trim().toUpperCase())
    ) {
      throw new ValidationError(
        `Invalid urgency level. Allowed values: [${referralService.URGENCY_LEVELS.join(', ')}]`
      );
    }
  }
});

const validateUpdateStage = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  const { stage } = body;

  if (
    !isNonEmptyString(stage) ||
    !referralService.STAGES.includes(stage.trim().toUpperCase())
  ) {
    throw new ValidationError(
      `Valid stage is required. Allowed stages: [${referralService.STAGES.join(', ')}]`
    );
  }

  assertOptionalStrings(body, ['notes']);
});

const validateFeedback = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  if (Object.keys(body).length === 0) {
    throw new ValidationError('Feedback payload must be a non-empty object.');
  }

  assertOptionalStrings(body, [
    'receivingDoctorName',
    'receivingHospital',
    'specialty',
    'outcomeStatus',
    'finalDiagnosisEn',
    'treatmentSummaryEn',
    'counterReferralAdviceEn',
    'notes'
  ]);
});

const validateReminder = validateRequest((req) => {
  const body = ensurePlainBody(req.body, true);
  assertOptionalStrings(body, ['recipient', 'message', 'channel']);
});

router.get('/', asyncHandler(referralController.listReferrals));
router.get('/export', asyncHandler(referralController.exportReferrals));
router.get('/overdue', asyncHandler(referralController.getOverdueReferrals));
router.get('/patient/:patientId', asyncHandler(referralController.getReferralsByPatient));
router.get('/:id', asyncHandler(referralController.getReferralById));
router.post('/', validateCreateReferral, asyncHandler(referralController.createReferral));
router.patch('/:id/stage', validateUpdateStage, asyncHandler(referralController.updateStage));
router.post('/:id/feedback', validateFeedback, asyncHandler(referralController.addFeedback));
router.post('/:id/reminders', validateReminder, asyncHandler(referralController.createReminder));
router.post('/:id/escalate', asyncHandler(referralController.escalateReferral));

module.exports = router;
