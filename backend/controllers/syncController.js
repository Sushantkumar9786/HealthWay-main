/**
 * Offline Sync & Replication HTTP Controller
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const syncService = require('../services/syncService');

/**
 * Handles `GET /api/sync/ping` and `ALL /api/sync/ping`.
 */
function ping(req, res) {
  return res.status(200).json({ status: 'pong', timestamp: Date.now() });
}

/**
 * Handles `GET /api/sync/status`.
 */
function getStatus(req, res) {
  return res.json({
    success: true,
    ...syncService.getSyncStatus()
  });
}

/**
 * Handles `POST /api/sync/batch`.
 */
function processBatch(req, res) {
  const result = syncService.processBatch(req.body);
  return res.json({
    success: true,
    ...result
  });
}

module.exports = {
  ping,
  getStatus,
  processBatch
};
