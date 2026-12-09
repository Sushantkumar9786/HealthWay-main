/**
 * Medicine & Stock Inventory API Routes
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const express = require('express');
const router = express.Router();
const medicineController = require('../controllers/medicineController');
const medicineService = require('../services/medicineService');
const { asyncHandler } = require('../middleware/errorHandler');
const {
  ensurePlainBody,
  isPlainObject,
  isNonEmptyString,
  assertOptionalStrings,
  validateRequest
} = require('../middleware/validate');
const { ValidationError } = require('../errors/AppError');

const validateStockUpdate = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  const { facilityId, medicineId, quantity } = body;

  if (
    !isNonEmptyString(facilityId) ||
    !isNonEmptyString(medicineId) ||
    quantity === undefined ||
    quantity === null ||
    quantity === '' ||
    typeof quantity === 'boolean' ||
    !Number.isFinite(Number(quantity)) ||
    Number(quantity) < 0
  ) {
    throw new ValidationError('Missing or invalid inventory parameters');
  }

  assertOptionalStrings(body, ['batchNumber', 'expiryDate', 'updateType']);
});

const validateIndent = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  const { facilityId, items, urgency } = body;

  if (!isNonEmptyString(facilityId) || !Array.isArray(items) || items.length === 0) {
    throw new ValidationError('Empty or invalid indent requisition');
  }

  for (const item of items) {
    if (!isPlainObject(item) || !isNonEmptyString(item.medicineId)) {
      throw new ValidationError('Each indent item must be an object with a non-empty medicineId string.');
    }
    const qtyValue =
      item.requestedQuantity !== undefined ? item.requestedQuantity : item.quantity;
    if (qtyValue !== undefined) {
      if (typeof qtyValue === 'boolean' || !Number.isFinite(Number(qtyValue)) || Number(qtyValue) <= 0) {
        throw new ValidationError('Indent item quantity must be a finite number greater than 0.');
      }
    }
  }

  if (urgency !== undefined && urgency !== null) {
    if (
      typeof urgency !== 'string' ||
      !medicineService.VALID_INDENT_URGENCIES.includes(urgency.trim().toUpperCase())
    ) {
      throw new ValidationError(
        `Invalid indent urgency. Allowed values: [${medicineService.VALID_INDENT_URGENCIES.join(', ')}]`
      );
    }
  }
});

const validateSubscribeAlert = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  const { phone, medicineId } = body;

  if (!isNonEmptyString(phone) || !isNonEmptyString(medicineId)) {
    throw new ValidationError('Valid phone and medicineId strings are required');
  }

  assertOptionalStrings(body, ['facilityId']);
});

router.get('/', asyncHandler(medicineController.listMedicines));
router.get('/export', asyncHandler(medicineController.exportMedicines));
router.get('/stock', asyncHandler(medicineController.listStock));
router.get('/:id', asyncHandler(medicineController.getMedicineById));
router.post('/stock/update', validateStockUpdate, asyncHandler(medicineController.updateStock));
router.post('/indent', validateIndent, asyncHandler(medicineController.submitIndent));
router.post('/subscribe-alert', validateSubscribeAlert, asyncHandler(medicineController.subscribeAlert));

module.exports = router;
