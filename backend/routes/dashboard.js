/**
 * District Facility Dashboard API Routes
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { asyncHandler } = require('../middleware/errorHandler');
const {
  ensurePlainBody,
  isNonEmptyString,
  assertOptionalStrings,
  validateRequest
} = require('../middleware/validate');
const { ValidationError } = require('../errors/AppError');

const validateFacilityAction = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  if (!isNonEmptyString(body.actionType)) {
    throw new ValidationError('Valid non-empty actionType string is required.');
  }
  assertOptionalStrings(body, ['notes']);
});

router.get('/facilities', asyncHandler(dashboardController.listFacilities));
router.get('/summary', asyncHandler(dashboardController.getSummary));
router.get('/district', asyncHandler(dashboardController.getDistrictOverview));
router.get('/facility/:id', asyncHandler(dashboardController.getFacilityById));
router.post('/facility/:id/action', validateFacilityAction, asyncHandler(dashboardController.triggerFacilityAction));

module.exports = router;
