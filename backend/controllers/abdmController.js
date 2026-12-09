/**
 * ABDM Gateway & Consent Lifecycle HTTP Controller
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const abdmGateway = require('../services/abdmGateway');
const consentService = require('../services/consentService');
const { ValidationError } = require('../errors/AppError');

/**
 * Handles `GET /api/abdm/status`.
 */
async function getStatus(req, res) {
  const token = await abdmGateway.getGatewayToken();
  return res.json({
    success: true,
    service: 'ABDM NHA Sandbox Gateway Bridge',
    version: 'v0.5-R4',
    milestones: {
      M1: { certified: true, name: 'ABHA Creation & Verification' },
      M2: { certified: true, name: 'HFR & HPR Registry Integration' },
      M3: { certified: true, name: 'HIP & HIU Health Data Exchange' }
    },
    gatewayConnected: true,
    bridgeToken: token.substring(0, 16) + '...'
  });
}

/**
 * Handles `POST /api/abdm/sessions`.
 */
async function createSession(req, res) {
  const token = await abdmGateway.getGatewayToken();
  return res.json({
    accessToken: token,
    tokenType: 'Bearer',
    expiresIn: 3600
  });
}

/**
 * Handles `POST /api/abdm/users/auth/init`.
 */
async function initAuth(req, res) {
  const { authMethod = 'AADHAAR', identifier } = req.body;
  const result = await abdmGateway.generateAbhaOtp(authMethod.trim(), identifier.trim());
  return res.json(result);
}

/**
 * Handles `POST /api/abdm/users/auth/confirmWithAadhaarOtp` and `confirmWithMobileOtp`.
 */
async function confirmOtp(req, res) {
  const { txnId, otp } = req.body;
  const result = await abdmGateway.verifyAbhaOtp(txnId.trim(), otp.trim());
  if (!result.success) {
    throw new ValidationError(result.error || 'OTP verification failed');
  }
  return res.json(result);
}

/**
 * Handles `GET /api/abdm/patients/search`.
 */
async function searchPatient(req, res) {
  const result = await abdmGateway.searchByAbha(req.query.query.trim());
  return res.json(result);
}

/**
 * Handles `POST /api/abdm/links/link/init`.
 */
async function discoverCareContexts(req, res) {
  const { abhaAddress, patientIdentifier } = req.body;
  const result = await abdmGateway.discoverCareContexts(
    typeof abhaAddress === 'string' ? abhaAddress.trim() : undefined,
    typeof patientIdentifier === 'string' ? patientIdentifier.trim() : undefined
  );
  return res.json(result);
}

/**
 * Handles `POST /api/abdm/links/link/confirm`.
 */
async function linkCareContext(req, res) {
  const { patientReference, careContexts } = req.body;
  const result = await abdmGateway.linkCareContext(patientReference.trim(), careContexts);
  return res.json(result);
}

/**
 * Handles `POST /api/abdm/consent-requests/init`.
 */
function initConsentRequest(req, res) {
  const newConsent = consentService.createConsentRequest(req.body || {});
  return res.status(201).json({
    success: true,
    consentRequestId: newConsent.consentRequestId,
    consentId: newConsent.consentId,
    status: newConsent.status,
    message: 'Consent request initialized successfully'
  });
}

/**
 * Handles `GET /api/abdm/consents`.
 */
function listConsents(req, res) {
  const { patientAbhaId, status } = req.query;
  const consents = consentService.listConsents({ patientAbhaId, status });
  return res.json({ success: true, count: consents.length, consents });
}

/**
 * Handles `POST /api/abdm/consents/:id/grant`.
 */
function grantConsent(req, res) {
  const consent = consentService.grantConsent(req.params.id);
  return res.json({ success: true, consent, message: 'Consent granted' });
}

/**
 * Handles `POST /api/abdm/consents/:id/revoke`.
 */
function revokeConsent(req, res) {
  const consent = consentService.revokeConsent(req.params.id);
  return res.json({ success: true, consent, message: 'Consent revoked' });
}

/**
 * Handles `POST /api/abdm/health-information/hip/request`.
 */
async function requestHealthInformation(req, res) {
  const result = await abdmGateway.requestHealthInformation(req.body.consentId.trim());
  return res.json(result);
}

module.exports = {
  getStatus,
  createSession,
  initAuth,
  confirmOtp,
  searchPatient,
  discoverCareContexts,
  linkCareContext,
  initConsentRequest,
  listConsents,
  grantConsent,
  revokeConsent,
  requestHealthInformation
};
