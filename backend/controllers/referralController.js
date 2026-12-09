/**
 * Referral Pipeline HTTP Controller
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const referralService = require('../services/referralService');

/**
 * Handles `GET /api/referrals`.
 */
function listReferrals(req, res) {
  const payload = referralService.listReferrals(req.query);
  return res.json({
    success: true,
    message: 'Referral tracking pipeline active',
    ...payload
  });
}

/**
 * Handles `GET /api/referrals/export`.
 */
function exportReferrals(req, res) {
  const exported = referralService.exportReferrals(req.query.format, req.query);
  if (exported.format === 'csv') {
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="${exported.filename}"`);
    return res.send(exported.content);
  }
  return res.json(exported.content);
}

/**
 * Handles `GET /api/referrals/overdue`.
 */
function getOverdueReferrals(req, res) {
  const overdueList = referralService.getOverdueReferrals();
  return res.json({
    success: true,
    count: overdueList.length,
    overdueReferrals: overdueList,
    data: overdueList
  });
}

/**
 * Handles `GET /api/referrals/patient/:patientId`.
 */
function getReferralsByPatient(req, res) {
  const list = referralService.getReferralsByPatient(req.params.patientId);
  return res.json({
    success: true,
    patientId: req.params.patientId,
    count: list.length,
    data: list,
    referrals: list
  });
}

/**
 * Handles `GET /api/referrals/:id`.
 */
function getReferralById(req, res) {
  const found = referralService.getReferralById(req.params.id);
  return res.json({
    success: true,
    referralId: found.referralId,
    token: found.token,
    data: found,
    referral: found,
    stage: found.stage,
    slaMet: found.stage === 'COMPLETED'
  });
}

/**
 * Handles `POST /api/referrals`.
 */
function createReferral(req, res) {
  const newReferral = referralService.createReferral(req.body);
  return res.status(201).json({
    success: true,
    token: newReferral.token,
    referralId: newReferral.referralId,
    data: newReferral
  });
}

/**
 * Handles `PATCH /api/referrals/:id/stage`.
 */
function updateStage(req, res) {
  const updated = referralService.updateStage(req.params.id, req.body);
  return res.json({
    success: true,
    referralId: updated.referralId,
    newStage: updated.stage,
    data: updated,
    updatedAt: updated.updatedAt
  });
}

/**
 * Handles `POST /api/referrals/:id/feedback`.
 */
function addFeedback(req, res) {
  const updated = referralService.addFeedback(req.params.id, req.body);
  return res.json({
    success: true,
    referralId: updated.referralId,
    feedback: updated.feedback,
    stage: 'COMPLETED',
    data: updated,
    updatedAt: updated.updatedAt
  });
}

/**
 * Handles `POST /api/referrals/:id/reminders`.
 */
function createReminder(req, res) {
  const reminder = referralService.createReminder(req.params.id, req.body || {});
  return res.status(201).json({
    success: true,
    ...reminder
  });
}

/**
 * Handles `POST /api/referrals/:id/escalate`.
 */
function escalateReferral(req, res) {
  const ticket = referralService.escalateReferral(req.params.id);
  return res.status(201).json({
    success: true,
    ...ticket
  });
}

module.exports = {
  listReferrals,
  exportReferrals,
  getOverdueReferrals,
  getReferralsByPatient,
  getReferralById,
  createReferral,
  updateStage,
  addFeedback,
  createReminder,
  escalateReferral
};
