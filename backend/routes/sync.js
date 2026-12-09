/**
 * Sync & Offline Replication API Routes
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const express = require('express');
const router = express.Router();
const syncController = require('../controllers/syncController');
const { asyncHandler } = require('../middleware/errorHandler');
const {
  ensurePlainBody,
  assertOptionalStrings,
  validateRequest
} = require('../middleware/validate');
const { ValidationError } = require('../errors/AppError');

const validateSyncBatch = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  if (!Array.isArray(body.items) || body.items.length === 0) {
    throw new ValidationError('Invalid batch submission: non-empty items array required');
  }
  assertOptionalStrings(body, ['clientId']);
});

router.all('/ping', syncController.ping);
router.get('/status', asyncHandler(syncController.getStatus));
router.post('/batch', validateSyncBatch, asyncHandler(syncController.processBatch));

module.exports = router;
