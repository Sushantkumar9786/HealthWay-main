import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { resetBrowserStorage } from './helpers/browserMocks';
import {
  evaluateUrgencyTier,
  evaluateEscalationLevel,
  INITIAL_HIGH_RISK_REGISTRY,
  RiskEngineService,
} from '../services/riskEngine';
import {
  RISK_CATEGORIES,
  URGENCY_LEVELS,
  ESCALATION_RULES,
  getFollowUpUrgency,
} from '../utils/riskEngine';

function offsetIsoDate(daysOffset: number): string {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + daysOffset);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

describe('riskEngine (services & utils)', () => {
  beforeEach(() => {
    resetBrowserStorage();
  });

  it('evaluates urgency tiers accurately across date offsets and invalid input', () => {
    const overdue = evaluateUrgencyTier(offsetIsoDate(-4));
    assert.equal(overdue.urgency, 'OVERDUE');
    assert.equal(overdue.daysOverdue, 4);

    const dueToday = evaluateUrgencyTier(offsetIsoDate(0));
    assert.equal(dueToday.urgency, 'DUE_TODAY');
    assert.equal(dueToday.daysOverdue, 0);

    const dueSoon = evaluateUrgencyTier(offsetIsoDate(2));
    assert.equal(dueSoon.urgency, 'DUE_SOON');
    assert.equal(dueSoon.daysOverdue, 0);

    const dueWeek = evaluateUrgencyTier(offsetIsoDate(6));
    assert.equal(dueWeek.urgency, 'DUE_WEEK');
    assert.equal(dueWeek.daysOverdue, 0);

    const onTrack = evaluateUrgencyTier(offsetIsoDate(15));
    assert.equal(onTrack.urgency, 'ON_TRACK');
    assert.equal(onTrack.daysOverdue, 0);

    const invalid = evaluateUrgencyTier('');
    assert.equal(invalid.urgency, 'ON_TRACK');
    assert.equal(invalid.daysOverdue, 0);
  });

  it('evaluates escalation levels from daysOverdue and severity', () => {
    assert.equal(evaluateEscalationLevel(0, 'CRITICAL'), 'NONE');
    assert.equal(evaluateEscalationLevel(-1, 'HIGH'), 'NONE');
    assert.equal(evaluateEscalationLevel(1, 'MODERATE'), 'ASHA_ALERT');
    assert.equal(evaluateEscalationLevel(2, 'HIGH'), 'ASHA_ALERT');
    assert.equal(evaluateEscalationLevel(3, 'HIGH'), 'MO_ALERT');
    assert.equal(evaluateEscalationLevel(6, 'MODERATE'), 'MO_ALERT');
    assert.equal(evaluateEscalationLevel(7, 'MODERATE'), 'DHO_CRITICAL');
    assert.equal(evaluateEscalationLevel(1, 'CRITICAL'), 'DHO_CRITICAL');
  });

  it('exposes risk categories, urgency levels, escalation rules, and getFollowUpUrgency in utils', () => {
    assert.equal(Object.keys(RISK_CATEGORIES).length, 7);
    assert.equal(Object.keys(URGENCY_LEVELS).length, 5);
    assert.equal(ESCALATION_RULES.length, 3);

    assert.equal(getFollowUpUrgency(offsetIsoDate(-2)).level.id, 'OVERDUE');
    assert.equal(getFollowUpUrgency(offsetIsoDate(-2)).daysOverdue, 2);
    assert.equal(getFollowUpUrgency(offsetIsoDate(0)).level.id, 'DUE_TODAY');
    assert.equal(getFollowUpUrgency(offsetIsoDate(3)).level.id, 'DUE_SOON');
    assert.equal(getFollowUpUrgency(offsetIsoDate(5)).level.id, 'DUE_WEEK');
    assert.equal(getFollowUpUrgency(offsetIsoDate(12)).level.id, 'ON_TRACK');

    // Full ISO timestamp parity via delegated evaluateUrgencyTier
    assert.equal(getFollowUpUrgency(`${offsetIsoDate(-3)}T14:30:00.000Z`).level.id, 'OVERDUE');
    assert.equal(getFollowUpUrgency(`${offsetIsoDate(0)}T08:00:00.000Z`).level.id, 'DUE_TODAY');
    assert.equal(getFollowUpUrgency(`${offsetIsoDate(10)}T23:59:59.000Z`).level.id, 'ON_TRACK');
  });

  it('loads initial cohort, finds patients by ID or ABHA ID, and computes analytics', () => {
    const patients = RiskEngineService.getPatients();
    assert.equal(patients.length, INITIAL_HIGH_RISK_REGISTRY.length);

    const byId = RiskEngineService.getPatientById('HRP-001');
    assert.equal(byId?.nameEn, 'Sunita Ramchandra Jadhav');

    const byAbha = RiskEngineService.getPatientById('HW-24-00000002');
    assert.equal(byAbha?.id, 'HRP-002');

    assert.equal(RiskEngineService.getPatientById('HRP-MISSING'), undefined);

    const analytics = RiskEngineService.getAnalytics();
    assert.equal(analytics.total, INITIAL_HIGH_RISK_REGISTRY.length);
    assert.ok(analytics.critical >= 3);
    assert.ok(analytics.avgAdherence >= 0 && analytics.avgAdherence <= 100);
    assert.equal(analytics.categoryCounts.PREGNANT, 2);
  });

  it('flags a new high-risk patient, logs home visits, and handles escalation', () => {
    const created = RiskEngineService.flagNewPatient({
      abhaId: 'HW-24-99990001',
      nameEn: 'Kavita Mohan Shinde',
      age: 29,
      gender: 'Female',
      phone: '9822000011',
      village: 'Wagholi',
      block: 'Haveli',
      district: 'Central District',
      category: 'PREGNANT',
      categoryLabelEn: 'High-Risk Pregnancy (ANC)',
      severity: 'HIGH',
      clinicalRiskFactorsEn: ['Anemia Hb 8.8 g/dL'],
      dangerSignsEn: ['Dizziness'],
      assignedAshaName: 'Prachi Patil',
      assignedAshaPhone: '9822101001',
      assignedPhcName: 'PHC Wagholi',
      assignedDoctorName: 'Dr. Anand Shinde',
      registrationDate: offsetIsoDate(0),
      lastVisitDate: offsetIsoDate(0),
      nextFollowUpDate: offsetIsoDate(10),
      adherencePercentage: 100,
      status: 'ACTIVE',
      vitalsSnapshot: { bp: '122/80 mmHg', hb: '8.8 g/dL' },
    });

    assert.equal(created.id, 'HRP-009');
    assert.equal(created.urgency, 'ON_TRACK');
    assert.equal(created.escalationLevel, 'NONE');

    const visited = RiskEngineService.logHomeVisit(created.id, {
      visitedBy: 'Prachi Patil',
      role: 'ASHA',
      vitals: { bp: '128/84', hbGdl: 9.2, weightKg: 56 },
      medicineAdherence: 'FULL',
      dangerSignsObserved: [],
      observationsEn: 'Patient feeling better after IFA supplementation',
      actionTakenEn: 'Scheduled repeat Hb test in 7 days',
      nextScheduledDate: offsetIsoDate(7),
    });

    assert.ok(visited);
    assert.equal(visited.visitsHistory.length, 1);
    assert.equal(visited.adherencePercentage, 100);
    assert.equal(visited.vitalsSnapshot.bp, '128/84 mmHg');
    assert.equal(visited.vitalsSnapshot.hb, '9.2 g/dL');
    assert.equal(visited.urgency, 'DUE_WEEK');

    assert.equal(
      RiskEngineService.logHomeVisit('HRP-DOES-NOT-EXIST', {
        visitedBy: 'Prachi Patil',
        role: 'ASHA',
        vitals: {},
        medicineAdherence: 'FULL',
        dangerSignsObserved: [],
        observationsEn: 'n/a',
        actionTakenEn: 'n/a',
        nextScheduledDate: offsetIsoDate(5),
      }),
      null
    );

    const escalated = RiskEngineService.escalatePatient(
      created.id,
      'MO_ALERT',
      'Refer to PHC Medical Officer for IV Iron Sucrose'
    );
    assert.equal(escalated?.escalationLevel, 'MO_ALERT');
    assert.equal(
      escalated?.escalationNotes,
      'Refer to PHC Medical Officer for IV Iron Sucrose'
    );
    assert.equal(
      RiskEngineService.escalatePatient('HRP-DOES-NOT-EXIST', 'DHO_CRITICAL', 'Test'),
      null
    );
  });
});
