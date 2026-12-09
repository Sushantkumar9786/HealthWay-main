/**
 * Interoperability Bridge & External Systems Express Routes
 * Connectors for ABDM, NHM, HMIS, MCTS, NIKSHAY, COWIN, NCD
 * Strictly zero unicode emojis.
 */

const express = require('express');
const router = express.Router();
const interopController = require('../controllers/interopController');
const { asyncHandler } = require('../middleware/errorHandler');
const { validateExportFormat, validateRequest } = require('../middleware/validate');

const validateExportParam = validateRequest((req) => {
  validateExportFormat(req.params.format, 'csv');
});

router.get('/systems', asyncHandler(interopController.listSystems));
router.post('/systems/:systemCode/sync', asyncHandler(interopController.syncSystem));
router.post('/systems/:systemCode/test-connection', asyncHandler(interopController.testConnection));
router.get('/nhm/hmis-report', asyncHandler(interopController.getHmisReport));
router.post('/nhm/hmis-report/submit', asyncHandler(interopController.submitHmisReport));
router.get('/nhm/mcts-report', asyncHandler(interopController.getMctsReport));
router.get('/nhm/nikshay-report', asyncHandler(interopController.getNikshayReport));
router.get('/nhm/ncd-report', asyncHandler(interopController.getNcdReport));
router.get('/queue/failed', asyncHandler(interopController.getFailedQueue));
router.post('/queue/retry', asyncHandler(interopController.retryFailedQueue));
router.get('/export/:format', validateExportParam, asyncHandler(interopController.exportReport));

module.exports = router;
