/**
 * Interoperability Bridge & NHM Reporting HTTP Controller
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const interopService = require('../services/interopService');
const nhmReporter = require('../services/nhmReporter');

/**
 * Handles `GET /api/interop/systems`.
 */
function listSystems(req, res) {
  const systems = interopService.listSystems();
  return res.json({
    success: true,
    total: systems.length,
    systems
  });
}

/**
 * Handles `POST /api/interop/systems/:systemCode/sync`.
 */
function syncSystem(req, res) {
  const result = interopService.syncSystem(req.params.systemCode);
  return res.json({
    success: true,
    ...result
  });
}

/**
 * Handles `POST /api/interop/systems/:systemCode/test-connection`.
 */
function testConnection(req, res) {
  const result = interopService.testConnection(req.params.systemCode);
  return res.json({
    success: true,
    ...result
  });
}

/**
 * Handles `GET /api/interop/nhm/hmis-report`.
 */
function getHmisReport(req, res) {
  const reportingMonth = req.query.month || 'June 2024';
  const report = nhmReporter.getHmisMonthlyReport(reportingMonth);
  return res.json({
    success: true,
    reportingMonth,
    totalIndicators: report.length,
    indicators: report
  });
}

/**
 * Handles `POST /api/interop/nhm/hmis-report/submit`.
 */
async function submitHmisReport(req, res) {
  const result = await nhmReporter.submitHmisReport(req.body || {});
  return res.json(result);
}

/**
 * Handles `GET /api/interop/nhm/mcts-report`.
 */
function getMctsReport(req, res) {
  const report = nhmReporter.getMctsReport(req.query.month || 'June 2024');
  return res.json({ success: true, report });
}

/**
 * Handles `GET /api/interop/nhm/nikshay-report`.
 */
function getNikshayReport(req, res) {
  const report = nhmReporter.getNikshayReport(req.query.month || 'June 2024');
  return res.json({ success: true, report });
}

/**
 * Handles `GET /api/interop/nhm/ncd-report`.
 */
function getNcdReport(req, res) {
  const report = nhmReporter.getNcdReport(req.query.month || 'June 2024');
  return res.json({ success: true, report });
}

/**
 * Handles `GET /api/interop/queue/failed`.
 */
function getFailedQueue(req, res) {
  const queue = nhmReporter.getFailedQueue();
  return res.json({ success: true, total: queue.length, queue });
}

/**
 * Handles `POST /api/interop/queue/retry`.
 */
async function retryFailedQueue(req, res) {
  const result = await nhmReporter.retryFailedQueue();
  return res.json(result);
}

/**
 * Handles `GET /api/interop/export/:format`.
 */
function exportReport(req, res) {
  const exported = interopService.exportHmisReport(req.params.format);
  if (exported.format === 'csv') {
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="${exported.filename}"`);
    return res.send(exported.content);
  }
  return res.json(exported.content);
}

module.exports = {
  listSystems,
  syncSystem,
  testConnection,
  getHmisReport,
  submitHmisReport,
  getMctsReport,
  getNikshayReport,
  getNcdReport,
  getFailedQueue,
  retryFailedQueue,
  exportReport
};
