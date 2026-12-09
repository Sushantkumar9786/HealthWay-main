/**
 * High-Risk Surveillance HTTP Controller
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const highRiskService = require('../services/highRiskService');

/**
 * Handles `GET /api/highrisk/patients`.
 */
function listPatients(req, res) {
  const results = highRiskService.listPatients(req.query);
  return res.json({
    success: true,
    count: results.length,
    data: results,
    patients: results
  });
}

/**
 * Handles `GET /api/highrisk/patients/:id`.
 */
function getPatientById(req, res) {
  const found = highRiskService.getPatientById(req.params.id);
  return res.json({ success: true, data: found, patient: found });
}

/**
 * Handles `POST /api/highrisk/patients`.
 */
function createPatient(req, res) {
  const record = highRiskService.createPatient(req.body);
  return res.status(201).json({
    success: true,
    patientId: record.patientId,
    message: 'Patient flagged and enrolled in surveillance register',
    data: record
  });
}

/**
 * Handles `POST /api/highrisk/visit`.
 */
function logVisit(req, res) {
  const visitRecord = highRiskService.logVisit(req.body);
  return res.json({
    success: true,
    message: 'Home visit logged and next appointment confirmed',
    visit: visitRecord
  });
}

/**
 * Handles `POST /api/highrisk/escalate`.
 */
function escalatePatient(req, res) {
  const result = highRiskService.escalatePatient(req.body);
  return res.json({
    success: true,
    ...result
  });
}

/**
 * Handles `GET /api/highrisk/analytics`.
 */
function getAnalytics(req, res) {
  const analytics = highRiskService.getAnalytics();
  return res.json({
    success: true,
    analytics
  });
}

module.exports = {
  listPatients,
  getPatientById,
  createPatient,
  logVisit,
  escalatePatient,
  getAnalytics
};
