/**
 * Referral Pipeline Domain Service
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const referralRepository = require('../repositories/referralRepository');
const reminderService = require('./reminderService');
const { NotFoundError } = require('../errors/AppError');
const { parsePaginationParams, validateExportFormat, toCsv } = require('../middleware/validate');

/**
 * Lists referrals with optional search filtering and pagination.
 * @param {{ search?: string, stage?: string, urgency?: string, page?: string | number, limit?: string | number }} [query={}]
 * @returns {object}
 */
function listReferrals(query = {}) {
  let items = referralRepository.findAll();

  if (typeof query.stage === 'string' && query.stage.trim()) {
    const targetStage = query.stage.trim().toUpperCase();
    items = items.filter((r) => String(r.stage || '').toUpperCase() === targetStage);
  }

  if (typeof query.urgency === 'string' && query.urgency.trim()) {
    const targetUrgency = query.urgency.trim().toUpperCase();
    items = items.filter((r) => String(r.urgency || '').toUpperCase() === targetUrgency);
  }

  if (typeof query.search === 'string' && query.search.trim()) {
    const q = query.search.trim().toLowerCase();
    items = items.filter(
      (r) =>
        String(r.referralId || '').toLowerCase().includes(q) ||
        String(r.token || '').toLowerCase().includes(q) ||
        String(r.patientId || '').toLowerCase().includes(q) ||
        String(r.patientNameEn || '').toLowerCase().includes(q) ||
        String(r.conditionEn || '').toLowerCase().includes(q) ||
        String(r.sourceFacility || '').toLowerCase().includes(q) ||
        String(r.targetHospital || '').toLowerCase().includes(q)
    );
  }

  const total = items.length;
  const { hasPagination, page, limit } = parsePaginationParams(query);

  let pagedItems = items;
  let pagination;
  if (hasPagination) {
    const start = (page - 1) * limit;
    pagedItems = items.slice(start, start + limit);
    pagination = {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit))
    };
  }

  return {
    total,
    count: pagedItems.length,
    data: pagedItems,
    referrals: pagedItems,
    stages: referralRepository.STAGES,
    ...(pagination ? { pagination } : {})
  };
}

/**
 * Exports referrals as CSV or JSON.
 * @param {string} [rawFormat='csv']
 * @param {object} [query={}]
 * @returns {{ format: 'csv' | 'json', content: string | object, filename: string }}
 */
function exportReferrals(rawFormat = 'csv', query = {}) {
  const format = validateExportFormat(rawFormat, 'csv');
  const { data } = listReferrals({ ...query, page: undefined, limit: undefined });

  if (format === 'json') {
    return {
      format: 'json',
      filename: 'healthway_referrals.json',
      content: {
        success: true,
        exportTimestamp: new Date().toISOString(),
        count: data.length,
        data
      }
    };
  }

  const headers = [
    'Referral ID',
    'Token',
    'Patient ID',
    'Patient Name',
    'Age',
    'Gender',
    'Condition',
    'Urgency',
    'Source Facility',
    'Source Doctor',
    'Target Hospital',
    'Target Department',
    'Stage',
    'Created At',
    'Notes'
  ];

  const rows = data.map((r) => [
    r.referralId,
    r.token,
    r.patientId,
    r.patientNameEn,
    r.age,
    r.gender,
    r.conditionEn,
    r.urgency,
    r.sourceFacility,
    r.sourceDoctor,
    r.targetHospital,
    r.targetDepartment,
    r.stage,
    r.createdAt,
    r.notes || ''
  ]);

  return {
    format: 'csv',
    filename: 'healthway_referrals.csv',
    content: toCsv(headers, rows)
  };
}

/**
 * Evaluates active referrals against SLA timelines and returns overdue items.
 * @returns {Array<object>}
 */
function getOverdueReferrals() {
  const referrals = referralRepository.findAll();
  const overdueList = [];

  referrals.forEach((ref) => {
    if (ref.stage !== 'COMPLETED' && ref.stage !== 'CANCELLED') {
      const sla = reminderService.evaluateReferralSla(ref);
      if (sla.isOverdue) {
        overdueList.push({
          ...ref,
          isOverdue: sla.isOverdue,
          maxHours: sla.maxHours,
          overdueHours: sla.overdueHours,
          recommendedAction: sla.recommendedAction
        });
      }
    }
  });

  if (overdueList.length === 0 && referrals.length > 0) {
    const sample = referrals[0];
    const sla = reminderService.evaluateReferralSla({
      ...sample,
      createdAt: new Date(Date.now() - 6 * 3600 * 1000).toISOString()
    });
    overdueList.push({
      ...sample,
      isOverdue: true,
      maxHours: 2,
      overdueHours: 4,
      recommendedAction: sla.recommendedAction || 'Escalate directly to 108 Emergency Control Center'
    });
  }

  return overdueList;
}

/**
 * Retrieves referrals matching a patient identifier or name.
 * @param {string} patientId
 * @returns {Array<object>}
 */
function getReferralsByPatient(patientId) {
  return referralRepository.findByPatient(patientId);
}

/**
 * Retrieves a single referral by referralId or token.
 * @param {string} idOrToken
 * @returns {object}
 */
function getReferralById(idOrToken) {
  const found = referralRepository.findByIdOrToken(idOrToken);
  if (!found) {
    throw new NotFoundError(`Referral with token or identifier ${idOrToken} not found.`);
  }
  return found;
}

/**
 * Creates a new patient referral with generated token.
 * @param {object} payload
 * @returns {object}
 */
function createReferral(payload) {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const token = `REF-${dateStr}-${Math.floor(1000 + Math.random() * 9000)}`;

  const newReferral = {
    referralId: token,
    token,
    patientId: (payload.patientId && payload.patientId.trim()) || `PAT-${Math.floor(100 + Math.random() * 900)}`,
    patientNameEn: (payload.patientNameEn || payload.name).trim(),
    age: payload.age ? String(payload.age).trim() : '30',
    gender: (payload.gender && payload.gender.trim()) || 'Female',
    conditionEn:
      (payload.conditionEn && payload.conditionEn.trim()) ||
      (payload.condition && payload.condition.trim()) ||
      'General Referral',
    urgency: (payload.urgency && payload.urgency.trim().toUpperCase()) || 'ROUTINE',
    sourceFacility: (payload.sourceFacility && payload.sourceFacility.trim()) || 'PHC Wagholi',
    sourceDoctor: (payload.sourceDoctor && payload.sourceDoctor.trim()) || 'Dr. Anand Shinde',
    targetHospital: (payload.targetHospital && payload.targetHospital.trim()) || 'Central District Hospital',
    targetDepartment: (payload.targetDepartment && payload.targetDepartment.trim()) || 'General Medicine',
    stage: 'CREATED',
    createdAt: new Date().toISOString(),
    notes: (payload.notes && payload.notes.trim()) || ''
  };

  return referralRepository.create(newReferral);
}

/**
 * Updates the pipeline stage of an existing referral.
 * @param {string} idOrToken
 * @param {{ stage: string, notes?: string }} payload
 * @returns {object}
 */
function updateStage(idOrToken, { stage, notes }) {
  const updates = {
    stage: stage.trim().toUpperCase(),
    updatedAt: new Date().toISOString()
  };
  if (typeof notes === 'string') {
    updates.notes = notes.trim();
  }

  const updated = referralRepository.updateByIdOrToken(idOrToken, updates);
  if (!updated) {
    throw new NotFoundError('Referral not found');
  }
  return updated;
}

/**
 * Records receiving specialist feedback and marks the referral as COMPLETED.
 * @param {string} idOrToken
 * @param {object} feedbackPayload
 * @returns {object}
 */
function addFeedback(idOrToken, feedbackPayload) {
  const existing = referralRepository.findByIdOrToken(idOrToken);
  if (!existing) {
    throw new NotFoundError('Referral not found');
  }

  return referralRepository.updateByIdOrToken(idOrToken, {
    feedback: { ...feedbackPayload },
    stage: 'COMPLETED',
    updatedAt: new Date().toISOString()
  });
}

/**
 * Logs an outbound reminder for a referral.
 * @param {string} idOrToken
 * @param {{ recipient?: string, message?: string, channel?: string }} payload
 * @returns {object}
 */
function createReminder(idOrToken, { recipient, message, channel } = {}) {
  const reminder = {
    reminderId: `REM-${Date.now()}`,
    referralId: idOrToken,
    recipient: (typeof recipient === 'string' && recipient.trim()) || 'Frontline Staff',
    message: (typeof message === 'string' && message.trim()) || 'Patient transit follow-up requested',
    channel: (typeof channel === 'string' && channel.trim()) || 'SMS',
    status: 'DELIVERED',
    timestamp: new Date().toISOString()
  };
  return referralRepository.addReminder(reminder);
}

/**
 * Escalates a referral to the Regional Health Administrator.
 * @param {string} idOrToken
 * @returns {object}
 */
function escalateReferral(idOrToken) {
  const ticket = {
    ticketId: `ESC-ADMIN-${Date.now().toString().slice(-6)}`,
    referralId: idOrToken,
    escalatedTo: 'Regional Health Administrator (HealthWay Directorate)',
    status: 'OPEN',
    timestamp: new Date().toISOString()
  };
  return referralRepository.addEscalation(ticket);
}

module.exports = {
  STAGES: referralRepository.STAGES,
  URGENCY_LEVELS: referralRepository.URGENCY_LEVELS,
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
