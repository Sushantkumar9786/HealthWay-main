/**
 * Emergency 108 Dispatch & Telemetry HTTP Controller
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const emergencyService = require('../services/emergencyService');

/**
 * Handles `POST /api/emergency/dispatch`.
 */
function dispatchEmergency(req, res) {
  const dispatchRecord = emergencyService.dispatchEmergency(req.body || {});
  return res.status(201).json({
    success: true,
    message: '108 Central ERSS Emergency Unit Dispatched Successfully',
    data: dispatchRecord
  });
}

/**
 * Handles `GET /api/emergency/track/:emergencyId`.
 */
function trackEmergency(req, res) {
  const tracking = emergencyService.trackEmergency(req.params.emergencyId);
  return res.json({
    success: true,
    ...tracking
  });
}

/**
 * Handles `POST /api/emergency/cancel/:emergencyId`.
 */
function cancelEmergency(req, res) {
  const result = emergencyService.cancelEmergency(req.params.emergencyId, req.body || {});
  return res.json({
    success: true,
    ...result
  });
}

/**
 * Handles `GET /api/emergency/contacts`.
 */
function getContacts(req, res) {
  return res.json({
    success: true,
    helplines: emergencyService.getHelplines()
  });
}

module.exports = {
  dispatchEmergency,
  trackEmergency,
  cancelEmergency,
  getContacts
};
