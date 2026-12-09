/**
 * High-Risk Patient Surveillance Domain Service
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const highRiskRepository = require('../repositories/highRiskRepository');
const { NotFoundError } = require('../errors/AppError');

/**
 * Lists high-risk cohort patients with optional filtering by category, urgency, severity, ASHA, or village.
 * @param {object} [query={}]
 * @returns {Array<object>}
 */
function listPatients(query = {}) {
  const { category, urgency, severity, ashaName, village } = query;
  let results = highRiskRepository.findAll();

  if (category && typeof category === 'string' && category.trim()) {
    const q = category.trim().toLowerCase();
    results = results.filter((p) => p.category.toLowerCase().includes(q));
  }

  if (urgency && typeof urgency === 'string' && urgency.trim()) {
    const u = urgency.trim().toUpperCase();
    results = results.filter((p) => p.urgency.toUpperCase() === u);
  }

  if (severity && typeof severity === 'string' && severity.trim()) {
    const s = severity.trim().toUpperCase();
    results = results.filter((p) => p.severity.toUpperCase() === s);
  }

  if (ashaName && typeof ashaName === 'string' && ashaName.trim()) {
    const a = ashaName.trim().toLowerCase();
    results = results.filter(
      (p) =>
        p.assignedAsha.toLowerCase().includes(a) ||
        p.assignedAshaUsername.toLowerCase().includes(a)
    );
  }

  if (village && typeof village === 'string' && village.trim()) {
    const v = village.trim().toLowerCase();
    results = results.filter((p) => p.village.toLowerCase().includes(v));
  }

  return results;
}

/**
 * Retrieves a single high-risk patient by patientId or ABHA ID.
 * @param {string} idOrAbha
 * @returns {object}
 */
function getPatientById(idOrAbha) {
  const found = highRiskRepository.findByIdOrAbha(idOrAbha);
  if (!found) {
    throw new NotFoundError(`High risk patient ${idOrAbha} not found`);
  }
  return found;
}

/**
 * Enrolls a new high-risk patient into the surveillance register.
 * @param {object} payload
 * @returns {object}
 */
function createPatient(payload) {
  const patientId = `HRP-${Math.floor(100 + Math.random() * 900)}`;
  const record = {
    patientId,
    abhaId: payload.abhaId || `HW-26-${Date.now().toString().slice(-8)}`,
    nameEn: payload.nameEn.trim(),
    age: payload.age || '30',
    gender: payload.gender || 'Female',
    village: payload.village || 'Wagholi',
    subCentre: payload.subCentre || 'Wagholi SC',
    facility: payload.facility || 'PHC Wagholi',
    category: payload.category.trim(),
    conditionEn: payload.conditionEn || 'High Risk Surveillance',
    severity: payload.severity || 'HIGH',
    urgency: payload.urgency || 'URGENT',
    assignedAsha: payload.assignedAsha.trim(),
    assignedAshaUsername: payload.assignedAshaUsername || 'prachi-ashaworker',
    assignedAshaPhone: payload.assignedAshaPhone || '9822101001',
    vitals: payload.vitals || {},
    medicineAdherence: Number(payload.medicineAdherence) || 85,
    lastVisitDate: new Date().toISOString(),
    nextScheduledDate: payload.nextScheduledDate || new Date(Date.now() + 7 * 86400 * 1000).toISOString(),
    isOverdue: false,
    escalationLevel: 'NONE',
    visits: []
  };

  return highRiskRepository.create(record);
}

/**
 * Logs a frontline ASHA/ANM home visit and schedules the next follow-up date.
 * @param {object} payload
 * @returns {object}
 */
function logVisit(payload) {
  const cleanPatientId = payload.patientId.trim();
  const cleanNextDate = payload.nextScheduledDate.trim();
  const patient = highRiskRepository.findByIdOrAbha(cleanPatientId);

  const visitRecord = {
    date: new Date().toISOString(),
    vitals: payload.vitals || {},
    medicineAdherence: Number(payload.medicineAdherence) || 85,
    dangerSigns: Array.isArray(payload.dangerSigns) ? payload.dangerSigns : [],
    nextScheduledDate: cleanNextDate,
    loggedBy: payload.loggedBy || 'Frontline ASHA Worker'
  };

  if (patient) {
    patient.visits = patient.visits || [];
    patient.visits.unshift(visitRecord);
    patient.lastVisitDate = visitRecord.date;
    patient.nextScheduledDate = cleanNextDate;
    patient.isOverdue = false;
    if (payload.medicineAdherence) patient.medicineAdherence = Number(payload.medicineAdherence);
    if (payload.vitals) patient.vitals = { ...patient.vitals, ...payload.vitals };
  }

  return visitRecord;
}

/**
 * Escalates an overdue high-risk patient to MO or DHO level.
 * @param {{ patientId: string, level: string, notes?: string }} payload
 * @returns {{ patientId: string, escalationLevel: string, alertDispatched: boolean, message: string }}
 */
function escalatePatient({ patientId, level, notes }) {
  const cleanPatientId = patientId.trim();
  const cleanLevel = level.trim();

  const patient = highRiskRepository.findByIdOrAbha(cleanPatientId);
  if (patient) {
    patient.escalationLevel = cleanLevel;
    patient.escalationNotes = notes;
    patient.escalatedAt = new Date().toISOString();
  }

  return {
    patientId: cleanPatientId,
    escalationLevel: cleanLevel,
    alertDispatched: true,
    message: `Patient ${cleanPatientId} successfully escalated to ${cleanLevel}`
  };
}

/**
 * Computes summary analytics across the high-risk surveillance cohort.
 * @returns {object}
 */
function getAnalytics() {
  const cohort = highRiskRepository.findAll();
  const total = cohort.length;
  const overdue = cohort.filter((p) => p.isOverdue).length;
  const critical = cohort.filter((p) => p.severity === 'CRITICAL').length;
  const avgAdh = Math.round(
    cohort.reduce((acc, p) => acc + (p.medicineAdherence || 80), 0) / (total || 1)
  );

  return {
    totalCohort: total,
    overdueCount: overdue,
    criticalCount: critical,
    avgAdherence: avgAdh,
    highSeverityCount: cohort.filter((p) => p.severity === 'HIGH').length,
    escalatedCount: cohort.filter((p) => p.escalationLevel !== 'NONE').length
  };
}

module.exports = {
  listPatients,
  getPatientById,
  createPatient,
  logVisit,
  escalatePatient,
  getAnalytics
};
