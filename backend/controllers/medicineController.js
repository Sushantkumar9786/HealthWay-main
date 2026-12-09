/**
 * Medicine & Inventory HTTP Controller
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const medicineService = require('../services/medicineService');

/**
 * Handles `GET /api/medicines`.
 */
function listMedicines(req, res) {
  const result = medicineService.listMedicines(req.query);
  return res.json({
    success: true,
    ...result
  });
}

/**
 * Handles `GET /api/medicines/export`.
 */
function exportMedicines(req, res) {
  const exported = medicineService.exportMedicines(req.query.format, req.query);
  if (exported.format === 'csv') {
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="${exported.filename}"`);
    return res.send(exported.content);
  }
  return res.json(exported.content);
}

/**
 * Handles `GET /api/medicines/stock`.
 */
function listStock(req, res) {
  const filtered = medicineService.listStock(req.query);
  return res.json({
    success: true,
    facilityId: req.query.facilityId || 'ALL',
    count: filtered.length,
    data: filtered,
    stocks: filtered
  });
}

/**
 * Handles `GET /api/medicines/:id`.
 */
function getMedicineById(req, res) {
  const item = medicineService.getMedicineById(req.params.id);
  return res.json({ success: true, data: item, medicine: item });
}

/**
 * Handles `POST /api/medicines/stock/update`.
 */
function updateStock(req, res) {
  const updatedRecord = medicineService.updateStock(req.body);
  return res.json({
    success: true,
    message: 'Stock updated successfully in facility inventory ledger',
    updatedStock: updatedRecord
  });
}

/**
 * Handles `POST /api/medicines/indent`.
 */
function submitIndent(req, res) {
  const record = medicineService.submitIndent(req.body);
  return res.status(201).json({
    success: true,
    indentNumber: record.indentNumber,
    status: 'SUBMITTED',
    warehouseDestination: record.warehouseDestination,
    data: record
  });
}

/**
 * Handles `POST /api/medicines/subscribe-alert`.
 */
function subscribeAlert(req, res) {
  const subscription = medicineService.subscribeAlert(req.body);
  return res.json({
    success: true,
    message: 'SMS stock subscription active. You will be notified via SMS upon restock.',
    subscription
  });
}

module.exports = {
  listMedicines,
  exportMedicines,
  listStock,
  getMedicineById,
  updateStock,
  submitIndent,
  subscribeAlert
};
