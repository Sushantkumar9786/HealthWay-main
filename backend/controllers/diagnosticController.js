/**
 * Diagnostics & Laboratory HTTP Controller
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const diagnosticService = require('../services/diagnosticService');

/**
 * Handles `GET /api/diagnostics/orders`.
 */
function listOrders(req, res) {
  const results = diagnosticService.listOrders(req.query);
  return res.json({
    success: true,
    message: 'Diagnostic test orders active',
    count: results.length,
    data: results,
    orders: results
  });
}

/**
 * Handles `GET /api/diagnostics/orders/:id`.
 */
function getOrderById(req, res) {
  const order = diagnosticService.getOrderById(req.params.id);
  return res.json({
    success: true,
    orderId: order.orderId,
    barcode: order.barcode,
    status: order.status,
    hasCriticalValue: Boolean(order.hasCriticalValue),
    data: order,
    order
  });
}

/**
 * Handles `POST /api/diagnostics/orders`.
 */
function createOrder(req, res) {
  const newOrder = diagnosticService.createOrder(req.body);
  return res.status(201).json({
    success: true,
    barcode: newOrder.barcode,
    orderId: newOrder.orderId,
    data: newOrder,
    order: newOrder
  });
}

/**
 * Handles `PATCH /api/diagnostics/orders/:id/status`.
 */
function updateOrderStatus(req, res) {
  const updated = diagnosticService.updateOrderStatus(req.params.id, req.body.status);
  return res.json({
    success: true,
    orderId: updated.orderId,
    newStatus: updated.status,
    data: updated,
    updatedAt: updated.updatedAt
  });
}

/**
 * Handles `POST /api/diagnostics/orders/:id/results`.
 */
function uploadOrderResults(req, res) {
  const { order, abhaRecordSyncId, pdfDownloadUrl } = diagnosticService.uploadOrderResults(
    req.params.id,
    req.body
  );

  return res.status(201).json({
    success: true,
    orderId: order.orderId,
    status: 'COMPLETED',
    results: order.results,
    impression: order.impression,
    verifiedBy: order.verifiedBy,
    abhaRecordSyncId,
    pdfDownloadUrl,
    data: order
  });
}

/**
 * Handles `GET /api/diagnostics/labs`.
 */
function listLabs(req, res) {
  const filtered = diagnosticService.listLabs(req.query);
  return res.json({
    success: true,
    count: filtered.length,
    labs: filtered,
    data: filtered,
    filters: req.query,
    filtersSupported: ['empanelled', 'homeCollection', 'openNow', 'govtOnly']
  });
}

/**
 * Handles `GET /api/diagnostics/tests`.
 */
function listTests(req, res) {
  const { tests, categories } = diagnosticService.listTests();
  return res.json({
    success: true,
    totalTests: tests.length,
    tests,
    data: tests,
    categories
  });
}

module.exports = {
  listOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  uploadOrderResults,
  listLabs,
  listTests
};
