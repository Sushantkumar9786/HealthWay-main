/**
 * ABDM (Ayushman Bharat Digital Mission) Express Routes
 * ABDM Gateway v0.5 / v1.0 API Endpoints
 * Strictly zero unicode emojis.
 */

const express = require('express');
const router = express.Router();
const abdmController = require('../controllers/abdmController');
const { asyncHandler } = require('../middleware/errorHandler');
const { ConsentPurposeEnum, FHIRDataTypesEnum } = require('../models/ConsentArtifact');
const {
  ensurePlainBody,
  isNonEmptyString,
  assertOptionalStrings,
  validateRequest
} = require('../middleware/validate');
const { ValidationError } = require('../errors/AppError');

const validateAuthInit = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  const authMethod = body.authMethod === undefined ? 'AADHAAR' : body.authMethod;
  if (!isNonEmptyString(authMethod) || !isNonEmptyString(body.identifier)) {
    throw new ValidationError(
      'Valid authMethod and identifier (Aadhaar or Mobile) strings are required'
    );
  }
});

const validateOtpConfirm = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  if (!isNonEmptyString(body.txnId) || !isNonEmptyString(body.otp)) {
    throw new ValidationError('Valid txnId and otp strings are required');
  }
});

const validatePatientSearch = validateRequest((req) => {
  if (!isNonEmptyString(req.query && req.query.query)) {
    throw new ValidationError('Query parameter is required');
  }
});

const validateLinkInit = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  if (!isNonEmptyString(body.abhaAddress) && !isNonEmptyString(body.patientIdentifier)) {
    throw new ValidationError(
      'Either abhaAddress or patientIdentifier must be a non-empty string.'
    );
  }
});

const validateLinkConfirm = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  if (
    !isNonEmptyString(body.patientReference) ||
    !Array.isArray(body.careContexts) ||
    body.careContexts.length === 0
  ) {
    throw new ValidationError(
      'Valid patientReference string and non-empty careContexts array are required.'
    );
  }
});

const validateConsentInit = validateRequest((req) => {
  const body = ensurePlainBody(req.body, true);
  req.body = body;

  assertOptionalStrings(body, ['patientAbhaId', 'patientName', 'purposeText', 'hipId', 'hiuId']);

  if (body.purposeCode !== undefined && body.purposeCode !== null) {
    if (
      typeof body.purposeCode !== 'string' ||
      !ConsentPurposeEnum.includes(body.purposeCode.trim())
    ) {
      throw new ValidationError(
        `Invalid purposeCode. Allowed values: [${ConsentPurposeEnum.join(', ')}]`
      );
    }
  }

  if (body.dataTypes !== undefined && body.dataTypes !== null) {
    if (
      !Array.isArray(body.dataTypes) ||
      body.dataTypes.some((t) => typeof t !== 'string' || !FHIRDataTypesEnum.includes(t))
    ) {
      throw new ValidationError(
        `Invalid dataTypes. Must be an array subset of [${FHIRDataTypesEnum.join(', ')}]`
      );
    }
  }
});

const validateHipRequest = validateRequest((req) => {
  const body = ensurePlainBody(req.body, false);
  if (!isNonEmptyString(body.consentId)) {
    throw new ValidationError('Valid consentId string is required');
  }
});

router.get('/status', asyncHandler(abdmController.getStatus));
router.post('/sessions', asyncHandler(abdmController.createSession));
router.post('/users/auth/init', validateAuthInit, asyncHandler(abdmController.initAuth));
router.post('/users/auth/confirmWithAadhaarOtp', validateOtpConfirm, asyncHandler(abdmController.confirmOtp));
router.post('/users/auth/confirmWithMobileOtp', validateOtpConfirm, asyncHandler(abdmController.confirmOtp));
router.get('/patients/search', validatePatientSearch, asyncHandler(abdmController.searchPatient));
router.post('/links/link/init', validateLinkInit, asyncHandler(abdmController.discoverCareContexts));
router.post('/links/link/confirm', validateLinkConfirm, asyncHandler(abdmController.linkCareContext));
router.post('/consent-requests/init', validateConsentInit, asyncHandler(abdmController.initConsentRequest));
router.get('/consents', asyncHandler(abdmController.listConsents));
router.post('/consents/:id/grant', asyncHandler(abdmController.grantConsent));
router.post('/consents/:id/revoke', asyncHandler(abdmController.revokeConsent));
router.post('/health-information/hip/request', validateHipRequest, asyncHandler(abdmController.requestHealthInformation));

module.exports = router;
