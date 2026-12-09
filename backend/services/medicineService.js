/**
 * Medicine & Inventory Domain Service
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const medicineRepository = require('../repositories/medicineRepository');
const { NotFoundError } = require('../errors/AppError');
const { parsePaginationParams, validateExportFormat, toCsv } = require('../middleware/validate');

const VALID_INDENT_URGENCIES = ['STANDARD', 'ROUTINE', 'URGENT', 'CRITICAL_EMERGENCY'];

/**
 * Computes stock tier status from quantity and minimum threshold.
 * @param {number} quantity
 * @param {number} minStock
 * @returns {'OUT_OF_STOCK' | 'CRITICAL' | 'LOW' | 'ADEQUATE'}
 */
function computeStockTier(quantity, minStock) {
  if (quantity === 0) return 'OUT_OF_STOCK';
  if (quantity < minStock * 0.25) return 'CRITICAL';
  if (quantity < minStock) return 'LOW';
  return 'ADEQUATE';
}

/**
 * Lists essential medicines with optional category/search filters and optional pagination.
 * @param {{ category?: string, search?: string, page?: string | number, limit?: string | number }} [query={}]
 * @returns {object}
 */
function listMedicines(query = {}) {
  let results = medicineRepository.findAllMedicines();

  if (query.category && typeof query.category === 'string' && query.category.trim()) {
    const cat = query.category.trim().toUpperCase();
    results = results.filter((m) => m.category.toUpperCase() === cat);
  }

  if (query.search && typeof query.search === 'string' && query.search.trim()) {
    const q = query.search.trim().toLowerCase();
    results = results.filter(
      (m) =>
        m.nameEn.toLowerCase().includes(q) ||
        m.genericName.toLowerCase().includes(q) ||
        m.medicineId.toLowerCase().includes(q)
    );
  }

  const total = results.length;
  const { hasPagination, page, limit } = parsePaginationParams(query);

  let paged = results;
  let pagination;
  if (hasPagination) {
    const start = (page - 1) * limit;
    paged = results.slice(start, start + limit);
    pagination = {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit))
    };
  }

  return {
    total,
    count: paged.length,
    data: paged,
    medicines: paged,
    ...(pagination ? { pagination } : {})
  };
}

/**
 * Exports Essential Drugs List (EDL) medicines as CSV or JSON.
 * @param {string} [rawFormat='csv']
 * @param {object} [query={}]
 * @returns {{ format: 'csv' | 'json', content: string | object, filename: string }}
 */
function exportMedicines(rawFormat = 'csv', query = {}) {
  const format = validateExportFormat(rawFormat, 'csv');
  const { data } = listMedicines({ ...query, page: undefined, limit: undefined });

  if (format === 'json') {
    return {
      format: 'json',
      filename: 'healthway_medicines_edl.json',
      content: {
        success: true,
        exportTimestamp: new Date().toISOString(),
        count: data.length,
        data
      }
    };
  }

  const headers = [
    'Medicine ID',
    'Name',
    'Generic Name',
    'Category',
    'Form',
    'Strength',
    'Unit',
    'Program',
    'Cold Chain',
    'Minimum Stock Default',
    'Dosage Guideline'
  ];

  const rows = data.map((m) => [
    m.medicineId,
    m.nameEn,
    m.genericName,
    m.category,
    m.form,
    m.strength,
    m.unit,
    m.program,
    m.coldChain ? 'Yes' : 'No',
    m.minimumStockDefault,
    m.dosageGuidelineEn
  ]);

  return {
    format: 'csv',
    filename: 'healthway_medicines_edl.csv',
    content: toCsv(headers, rows)
  };
}

/**
 * Lists facility stock ledger entries filtered by facilityId, status, or medicineId.
 * @param {{ facilityId?: string, status?: string, medicineId?: string }} [query={}]
 * @returns {Array<object>}
 */
function listStock(query = {}) {
  let filtered = medicineRepository.findAllStock();

  if (query.facilityId && typeof query.facilityId === 'string' && query.facilityId !== 'ALL') {
    const fid = query.facilityId.trim().toLowerCase();
    filtered = filtered.filter((s) => s.facilityId.toLowerCase() === fid);
  }

  if (query.status && typeof query.status === 'string' && query.status !== 'ALL') {
    const st = query.status.trim().toUpperCase();
    filtered = filtered.filter((s) => s.status.toUpperCase() === st);
  }

  if (query.medicineId && typeof query.medicineId === 'string') {
    const mid = query.medicineId.trim().toLowerCase();
    filtered = filtered.filter((s) => s.medicineId.toLowerCase() === mid);
  }

  return filtered;
}

/**
 * Retrieves a single medicine from the EDL catalog by ID.
 * @param {string} medicineId
 * @returns {object}
 */
function getMedicineById(medicineId) {
  const item = medicineRepository.findMedicineById(medicineId);
  if (!item) {
    throw new NotFoundError('Medicine not found in HealthWay EDL');
  }
  return item;
}

/**
 * Updates stock quantity and batch details for a facility medicine, deriving `minimumStock`
 * from the EDL catalog (`minimumStockDefault`) or falling back to 100 for ad-hoc items.
 * @param {object} payload
 * @returns {object}
 */
function updateStock({ facilityId, medicineId, quantity, batchNumber, expiryDate }) {
  const cleanFacilityId = facilityId.trim();
  const cleanMedicineId = medicineId.trim();
  const numQty = Number(quantity);

  const existing = medicineRepository.findStockItem(cleanFacilityId, cleanMedicineId);
  const catalogMedicine = medicineRepository.findMedicineById(cleanMedicineId);
  const minStock =
    catalogMedicine && Number.isFinite(catalogMedicine.minimumStockDefault)
      ? catalogMedicine.minimumStockDefault
      : existing && Number.isFinite(existing.minimumStock)
        ? existing.minimumStock
        : 100;

  const calculatedStatus = computeStockTier(numQty, minStock);

  const updatedRecord = {
    stockId: existing ? existing.stockId : `STK-${Date.now()}`,
    facilityId: cleanFacilityId,
    facilityName: existing ? existing.facilityName : `Facility ${cleanFacilityId}`,
    facilityType: existing ? existing.facilityType : 'PHC',
    medicineId: cleanMedicineId,
    quantity: numQty,
    minimumStock: minStock,
    batchNumber:
      typeof batchNumber === 'string' && batchNumber.trim() ? batchNumber.trim() : 'BATCH-MANUAL',
    expiryDate:
      typeof expiryDate === 'string' && expiryDate.trim() ? expiryDate.trim() : '2026-12-31',
    status: calculatedStatus,
    updatedAt: new Date().toISOString()
  };

  return medicineRepository.upsertStock(cleanFacilityId, cleanMedicineId, updatedRecord);
}

/**
 * Submits an emergency or routine warehouse indent requisition.
 * @param {{ facilityId: string, items: Array<object>, urgency?: string }} payload
 * @returns {object}
 */
function submitIndent({ facilityId, items, urgency }) {
  const indentNumber = `IND-2026-HW-${Math.floor(1000 + Math.random() * 9000)}`;
  const record = {
    id: `indent-${Date.now()}`,
    indentNumber,
    facilityId: facilityId.trim(),
    items,
    urgency: (typeof urgency === 'string' && urgency.trim().toUpperCase()) || 'STANDARD',
    status: 'SUBMITTED',
    warehouseDestination: 'HealthWay Central Medical Store',
    submittedAt: new Date().toISOString()
  };

  return medicineRepository.createIndent(record);
}

/**
 * Registers an SMS restock alert subscription for a patient.
 * @param {{ phone: string, medicineId: string, facilityId?: string }} payload
 * @returns {object}
 */
function subscribeAlert({ phone, medicineId, facilityId }) {
  const subscription = {
    id: `sub-${Date.now()}`,
    phone: phone.trim(),
    medicineId: medicineId.trim(),
    facilityId: typeof facilityId === 'string' && facilityId.trim() ? facilityId.trim() : 'ALL',
    subscribedAt: new Date().toISOString()
  };
  return medicineRepository.createSubscription(subscription);
}

module.exports = {
  VALID_INDENT_URGENCIES,
  computeStockTier,
  listMedicines,
  exportMedicines,
  listStock,
  getMedicineById,
  updateStock,
  submitIndent,
  subscribeAlert
};
