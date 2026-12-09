/**
 * HL7 FHIR R4 Express Server Routes
 * Endpoints for FHIR Resource Queries, CapabilityStatement, and Document Bundle Generation
 * Strictly zero unicode emojis.
 */

const express = require('express');
const router = express.Router();
const fhirController = require('../controllers/fhirController');
const { asyncHandler } = require('../middleware/errorHandler');

router.get('/metadata', asyncHandler(fhirController.getMetadata));
router.get('/Patient/:id', asyncHandler(fhirController.getPatient));
router.post('/generate/:docType', asyncHandler(fhirController.generateBundle));
router.get('/Bundle/:id', asyncHandler(fhirController.getBundle));
router.post('/Bundle', asyncHandler(fhirController.ingestBundle));
router.get('/Observation', asyncHandler(fhirController.searchObservations));
router.get('/Condition', asyncHandler(fhirController.searchConditions));
router.get('/MedicationRequest', asyncHandler(fhirController.searchMedicationRequests));

module.exports = router;
