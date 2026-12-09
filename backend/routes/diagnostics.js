/**
 * HealthWay - Diagnostics & Laboratory Express Routes
 * Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const express = require('express');
const router = express.Router();
const diagnosticController = require('../controllers/diagnosticController');
const diagnosticService = require('../services/diagnosticService');
const { asyncHandler } = require('../middleware/errorHandler');
const {
  ensurePlainBody,
  isPlainObject,
  isNonEmptyString,
  assertOptionalStrings,
  validateRequest
} = require('../middleware/validate');
const { ValidationError } = require('../errors/AppError');

const validateCreateOrder = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  const hasName = isNonEmptyString(body.patientNameEn) || isNonEmptyString(body.patientName);
  const hasPatientAndTest = isNonEmptyString(body.patientId) && isNonEmptyString(body.testCode);

  if (!hasName && !hasPatientAndTest) {
    throw new ValidationError(
      'Order requires a non-empty patientNameEn/patientName string, or both patientId and testCode strings.'
    );
  }

  assertOptionalStrings(body, [
    'patientId',
    'patientNameEn',
    'patientName',
    'testCode',
    'testNameEn',
    'testName',
    'category',
    'facilityId',
    'facilityName',
    'prescribedBy'
  ]);
});

const validateOrderStatus = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  const { status } = body;

  if (
    !isNonEmptyString(status) ||
    !diagnosticService.VALID_ORDER_STATUSES.includes(status.trim().toUpperCase())
  ) {
    throw new ValidationError(
      `Invalid order status. Allowed values: [${diagnosticService.VALID_ORDER_STATUSES.join(', ')}]`
    );
  }
});

const validateOrderResults = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  const { results, hasCriticalValue } = body;

  const validResults =
    isPlainObject(results) || (Array.isArray(results) && results.length > 0);
  if (!validResults) {
    throw new ValidationError('results must be a non-null object or a non-empty array.');
  }

  assertOptionalStrings(body, ['impression', 'verifiedBy']);

  if (hasCriticalValue !== undefined && typeof hasCriticalValue !== 'boolean') {
    throw new ValidationError('hasCriticalValue must be a boolean when provided.');
  }
});

router.get('/orders', asyncHandler(diagnosticController.listOrders));
router.get('/orders/:id', asyncHandler(diagnosticController.getOrderById));
router.post('/orders', validateCreateOrder, asyncHandler(diagnosticController.createOrder));
router.patch('/orders/:id/status', validateOrderStatus, asyncHandler(diagnosticController.updateOrderStatus));
router.post('/orders/:id/results', validateOrderResults, asyncHandler(diagnosticController.uploadOrderResults));
router.get('/labs', asyncHandler(diagnosticController.listLabs));
router.get('/tests', asyncHandler(diagnosticController.listTests));

module.exports = router;
