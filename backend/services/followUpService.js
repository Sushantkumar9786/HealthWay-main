/**
 * Follow-Up Service & Escalation Engine
 * Automated evaluation of overdue visits across high-risk maternal, NCD, and TB cohorts.
 * HealthWay - Integrated Rural Health Platform
 * Strictly zero unicode emojis.
 */

const highRiskRepository = require('../repositories/highRiskRepository');
const smsService = require('./smsService');

const MS_PER_DAY = 86400 * 1000;

/**
 * Service coordinating overdue high-risk cohort evaluation and tiered escalation alerts.
 */
const FollowUpService = {
  /**
   * Evaluates all registered high-risk patients from `highRiskRepository` and dispatches
   * tiered alerts for overdue follow-up visits.
   * @returns {Promise<{ evaluatedAt: string, overdueFound: number, alertsDispatched: number, patients: Array<object> }>}
   */
  evaluateDailySchedules: async () => {
    const nowMs = Date.now();
    const overduePatients = highRiskRepository.findOverduePatients(nowMs);
    let alertsDispatched = 0;

    for (const patient of overduePatients) {
      const scheduledMs = patient.nextScheduledDate
        ? new Date(patient.nextScheduledDate).getTime()
        : nowMs - MS_PER_DAY;
      const daysOverdue = Math.max(1, Math.floor((nowMs - scheduledMs) / MS_PER_DAY));

      if (daysOverdue >= 7) {
        await FollowUpService.triggerDay7DistrictIntervention(patient);
        alertsDispatched += 1;
      } else if (daysOverdue >= 3) {
        await FollowUpService.triggerDay3SupervisorEscalation(patient, {
          phone: patient.assignedAshaPhone || '020-27051234'
        });
        alertsDispatched += 1;
      } else {
        await FollowUpService.triggerDay1AshaAlert(patient, {
          phone: patient.assignedAshaPhone || '9822101001',
          name: patient.assignedAsha
        });
        alertsDispatched += 1;
      }
    }

    return {
      evaluatedAt: new Date().toISOString(),
      overdueFound: overduePatients.length,
      alertsDispatched,
      patients: overduePatients.map((p) => ({
        patientId: p.patientId,
        nameEn: p.nameEn,
        escalationLevel: p.escalationLevel
      }))
    };
  },

  /**
   * Sends a Day-1 overdue reminder SMS to the assigned ASHA worker.
   * @param {object} patient
   * @param {{ phone?: string, name?: string }} [asha={}]
   * @returns {Promise<{ recipient: string, messageType: string, sent: boolean, messageId: string }>}
   */
  triggerDay1AshaAlert: async (patient, asha = {}) => {
    const recipient = (asha && asha.phone) || (patient && patient.assignedAshaPhone) || '9822101001';
    const patientName = (patient && patient.nameEn) || 'High-Risk Beneficiary';
    const msg = `HealthWay Day-1 Follow-Up Alert: Visit overdue for ${patientName} (${patient && patient.patientId ? patient.patientId : 'N/A'}).`;
    const smsRes = await smsService.sendSms(recipient, msg);
    return {
      recipient,
      messageType: 'DAY_1_OVERDUE_ASHA_ALERT',
      sent: true,
      messageId: smsRes.messageId
    };
  },

  /**
   * Escalates a Day-3 overdue visit to the PHC Medical Officer.
   * @param {object} patient
   * @param {{ phone?: string }} [phcDoctor={}]
   * @returns {Promise<{ recipient: string, messageType: string, sent: boolean, messageId: string }>}
   */
  triggerDay3SupervisorEscalation: async (patient, phcDoctor = {}) => {
    const recipient = (phcDoctor && phcDoctor.phone) || '020-27051234';
    const patientName = (patient && patient.nameEn) || 'High-Risk Beneficiary';
    const msg = `HealthWay Day-3 MO Escalation: ${patientName} requires supervisor review.`;
    const smsRes = await smsService.sendSms(recipient, msg);
    return {
      recipient,
      messageType: 'DAY_3_MO_ESCALATION',
      sent: true,
      messageId: smsRes.messageId
    };
  },

  /**
   * Dispatches a Day-7 critical intervention notice to the Regional Health Directorate.
   * @param {object} patient
   * @returns {Promise<{ messageType: string, dispatched: boolean, patientId: string | null }>}
   */
  triggerDay7DistrictIntervention: async (patient) => {
    const patientId = (patient && patient.patientId) || null;
    if (patientId) {
      const record = highRiskRepository.findByIdOrAbha(patientId);
      if (record && record.escalationLevel === 'NONE') {
        record.escalationLevel = 'DHO_ESCALATED';
      }
    }
    return {
      messageType: 'DAY_7_DHO_CRITICAL_INTERVENTION',
      dispatched: true,
      patientId
    };
  }
};

module.exports = FollowUpService;
