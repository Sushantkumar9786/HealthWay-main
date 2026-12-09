/**
 * Diagnostics & Laboratory Domain Service
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const diagnosticRepository = require('../repositories/diagnosticRepository');
const { NotFoundError } = require('../errors/AppError');

const VALID_ORDER_STATUSES = [
  'ORDERED',
  'SAMPLE_COLLECTED',
  'COLLECTED',
  'IN_TRANSIT',
  'PROCESSING',
  'COMPLETED',
  'CANCELLED'
];

/**
 * Lists diagnostic orders filtered by optional status, patientId, or barcode.
 * @param {{ status?: string, patientId?: string, barcode?: string }} [query={}]
 * @returns {Array<object>}
 */
function listOrders(query = {}) {
  let results = diagnosticRepository.findAllOrders();

  if (typeof query.status === 'string' && query.status.trim()) {
    const s = query.status.trim().toUpperCase();
    results = results.filter((o) => o.status.toUpperCase() === s);
  }

  if (typeof query.patientId === 'string' && query.patientId.trim()) {
    const pid = query.patientId.trim().toLowerCase();
    results = results.filter((o) => o.patientId.toLowerCase() === pid);
  }

  if (typeof query.barcode === 'string' && query.barcode.trim()) {
    const bc = query.barcode.trim().toLowerCase();
    results = results.filter((o) => o.barcode.toLowerCase() === bc);
  }

  return results;
}

/**
 * Retrieves a diagnostic order by orderId or barcode.
 * @param {string} idOrBarcode
 * @returns {object}
 */
function getOrderById(idOrBarcode) {
  const order = diagnosticRepository.findOrderByIdOrBarcode(idOrBarcode);
  if (!order) {
    throw new NotFoundError(`Order ${idOrBarcode} not found`);
  }
  return order;
}

/**
 * Prescribes and persists a new diagnostic test order.
 * @param {object} payload
 * @returns {object}
 */
function createOrder(payload) {
  const barcode = `HW-LAB-${Math.floor(100000 + Math.random() * 900000)}`;
  const orderId = `ORD-2026-${Math.floor(100 + Math.random() * 900)}`;

  const newOrder = {
    orderId,
    barcode,
    patientId: (payload.patientId && payload.patientId.trim()) || `PAT-${Math.floor(100 + Math.random() * 900)}`,
    patientNameEn:
      (payload.patientNameEn && payload.patientNameEn.trim()) ||
      (payload.patientName && payload.patientName.trim()) ||
      'Patient',
    testCode: (payload.testCode && payload.testCode.trim()) || 'CBC-01',
    testNameEn:
      (payload.testNameEn && payload.testNameEn.trim()) ||
      (payload.testName && payload.testName.trim()) ||
      'Complete Blood Count',
    category: (payload.category && payload.category.trim()) || 'Hematology',
    status: 'ORDERED',
    facilityId: (payload.facilityId && payload.facilityId.trim()) || 'FAC001',
    facilityName: (payload.facilityName && payload.facilityName.trim()) || 'PHC Wagholi',
    prescribedBy: (payload.prescribedBy && payload.prescribedBy.trim()) || 'Dr. Anand Shinde',
    hasCriticalValue: false,
    orderedAt: new Date().toISOString()
  };

  return diagnosticRepository.createOrder(newOrder);
}

/**
 * Updates the workflow status of an existing diagnostic order.
 * @param {string} idOrBarcode
 * @param {string} status
 * @returns {object}
 */
function updateOrderStatus(idOrBarcode, status) {
  const updated = diagnosticRepository.updateOrder(idOrBarcode, {
    status: status.trim().toUpperCase(),
    updatedAt: new Date().toISOString()
  });

  if (!updated) {
    throw new NotFoundError('Test order not found');
  }

  return updated;
}

/**
 * Uploads verified diagnostic results onto an existing order and marks it COMPLETED.
 * @param {string} idOrBarcode
 * @param {{ results: object | Array<unknown>, impression?: string, verifiedBy?: string, hasCriticalValue?: boolean }} payload
 * @returns {object}
 */
function uploadOrderResults(idOrBarcode, payload) {
  const existing = diagnosticRepository.findOrderByIdOrBarcode(idOrBarcode);
  if (!existing) {
    throw new NotFoundError(`Diagnostic order ${idOrBarcode} not found`);
  }

  const abhaRecordSyncId = `ABHA-FHIR-DIAG-${Date.now()}`;
  const pdfDownloadUrl = `/reports/${existing.orderId}.pdf`;

  const updated = diagnosticRepository.updateOrder(idOrBarcode, {
    status: 'COMPLETED',
    results: payload.results,
    impression:
      (typeof payload.impression === 'string' && payload.impression.trim()) || existing.impression,
    verifiedBy:
      (typeof payload.verifiedBy === 'string' && payload.verifiedBy.trim()) || 'Duty Pathologist',
    hasCriticalValue: Boolean(payload.hasCriticalValue),
    completedAt: new Date().toISOString(),
    abhaRecordSyncId
  });

  return {
    order: updated,
    abhaRecordSyncId,
    pdfDownloadUrl
  };
}

/**
 * Lists empanelled laboratories with optional query filters.
 * @param {{ govtOnly?: string, homeCollection?: string, empanelled?: string, openNow?: string }} [query={}]
 * @returns {Array<object>}
 */
function listLabs(query = {}) {
  let filtered = diagnosticRepository.findAllLabs();

  if (query.govtOnly === 'true') {
    filtered = filtered.filter((l) => l.govtOnly === true);
  }
  if (query.homeCollection === 'true') {
    filtered = filtered.filter((l) => l.homeCollection === true);
  }
  if (query.empanelled === 'true') {
    filtered = filtered.filter((l) => l.empanelled === true);
  }
  if (query.openNow === 'true') {
    filtered = filtered.filter((l) => l.openNow === true);
  }

  return filtered;
}

/**
 * Returns the full diagnostic tests directory and categories.
 * @returns {{ tests: Array<object>, categories: string[] }}
 */
function listTests() {
  return {
    tests: diagnosticRepository.findAllTests(),
    categories: ['Hematology', 'Biochemistry', 'Urine', 'Microbiology', 'Serology', 'Radiology']
  };
}

module.exports = {
  VALID_ORDER_STATUSES,
  listOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  uploadOrderResults,
  listLabs,
  listTests
};
