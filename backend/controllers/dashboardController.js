/**
 * District & Facility Dashboard HTTP Controller
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const dashboardService = require('../services/dashboardService');

/**
 * Handles `GET /api/dashboard/facilities`.
 * Preserves raw array response shape expected by frontend & integration tests.
 */
function listFacilities(req, res) {
  return res.json(dashboardService.listFacilities());
}

/**
 * Handles `GET /api/dashboard/summary`.
 */
function getSummary(req, res) {
  const summary = dashboardService.getSummary();
  return res.json({
    success: true,
    ...summary
  });
}

/**
 * Handles `GET /api/dashboard/district`.
 */
function getDistrictOverview(req, res) {
  const overview = dashboardService.getDistrictOverview();
  return res.json({
    success: true,
    ...overview
  });
}

/**
 * Handles `GET /api/dashboard/facility/:id`.
 */
function getFacilityById(req, res) {
  const facility = dashboardService.getFacilityById(req.params.id);
  return res.json({
    success: true,
    facility
  });
}

/**
 * Handles `POST /api/dashboard/facility/:id/action`.
 */
function triggerFacilityAction(req, res) {
  const result = dashboardService.triggerFacilityAction(req.params.id, req.body);
  return res.json({
    success: true,
    ...result
  });
}

module.exports = {
  listFacilities,
  getSummary,
  getDistrictOverview,
  getFacilityById,
  triggerFacilityAction
};
