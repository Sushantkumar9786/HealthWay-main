import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { resetBrowserStorage } from './helpers/browserMocks';
import {
  URGENCY_CONFIGS,
  HOSPITALS_DIRECTORY,
  STAGES_ORDER,
  STAGE_CONFIGS,
  generateReferralToken,
  referralService,
} from '../services/referralService';

describe('referralService', () => {
  beforeEach(() => {
    resetBrowserStorage();
    referralService.resetToDefaults();
  });

  it('exposes urgency configs, hospitals directory, stages order, and token generator', () => {
    assert.equal(Object.keys(URGENCY_CONFIGS).length, 4);
    assert.ok(HOSPITALS_DIRECTORY.length >= 5);
    assert.equal(STAGES_ORDER.length, 7);
    assert.equal(STAGE_CONFIGS.COMPLETED.stepNumber, 7);

    const token = generateReferralToken();
    assert.match(token, /^REF-\d{8}-\d{4}$/);
  });

  it('retrieves seeded referrals by ID/token (case-insensitive) and patient ID', () => {
    const all = referralService.getAllReferrals();
    assert.ok(all.length >= 5);

    const byId = referralService.getReferralById('  ref-20240615-9102  ');
    assert.equal(byId?.id, 'REF-20240615-9102');
    assert.equal(referralService.getReferralByToken('REF-20240615-9102')?.patientId, 'PT-001');

    const byPatient = referralService.getReferralsByPatientId('PT-001');
    assert.ok(byPatient.length >= 1);
    assert.equal(referralService.getReferralById('REF-NONEXISTENT'), undefined);
  });

  it('creates a new referral with CREATED stage, history, and patient SMS reminder', () => {
    const created = referralService.createReferral({
      patientId: 'PT-900',
      patientNameEn: 'Meera Suresh Kale',
      patientPhone: '9822990011',
      patientVillage: 'Wagholi',
      patientAge: 31,
      patientGender: 'Female',
      abhaId: 'HW-24-00000900',
      referringFacilityEn: 'PHC Wagholi',
      referringDoctorEn: 'Dr. Anand Shinde',
      targetHospitalId: 'HOSP-01',
      targetHospitalNameEn: 'Central District Hospital',
      departmentEn: 'Department of Obstetrics & Gynecology (OBGYN)',
      urgency: 'URGENT',
      primaryReasonEn: 'Severe anemia requiring tertiary transfusion',
      provisionalDiagnosis: 'Severe Anemia in Pregnancy',
      vitalsSummary: { bp: '122/78 mmHg', pulse: '84 bpm', spO2: '98%' },
      transportNeeded: true,
      transportType: '102_JANANI',
      ashaEscortAssigned: true,
      ashaName: 'Prachi Patil',
      ashaPhone: '9822101001',
      stage: 'CREATED',
    });

    assert.match(created.id, /^REF-\d{8}-\d{4}$/);
    assert.equal(created.stage, 'CREATED');
    assert.equal(created.isOverdue, false);
    assert.equal(created.stageHistory.length, 1);
    assert.equal(created.reminders.length, 1);
    assert.equal(referralService.getReferralById(created.id)?.patientNameEn, 'Meera Suresh Kale');
  });

  it('advances referral stage, clears overdue on COMPLETED, and handles missing IDs', () => {
    const tempRef = referralService.createReferral({
      patientId: 'PT-STAGE-1',
      patientNameEn: 'Stage Test Patient',
      patientPhone: '9822990022',
      patientVillage: 'Wagholi',
      patientAge: 35,
      patientGender: 'Male',
      abhaId: 'HW-24-00000901',
      referringFacilityEn: 'PHC Wagholi',
      referringDoctorEn: 'Dr. Anand Shinde',
      targetHospitalId: 'HOSP-01',
      targetHospitalNameEn: 'Central District Hospital',
      departmentEn: 'General Medicine',
      urgency: 'URGENT',
      primaryReasonEn: 'Persistent chest discomfort',
      provisionalDiagnosis: 'Angina rule-out',
      vitalsSummary: { bp: '140/90 mmHg', pulse: '90 bpm', spO2: '97%' },
      transportNeeded: false,
      ashaEscortAssigned: false,
      stage: 'CREATED',
    });

    const updated = referralService.updateStage(tempRef.id, 'ACCEPTED', 'Bed reserved in PICU');
    assert.ok(updated);
    assert.equal(updated.stage, 'ACCEPTED');
    assert.equal(updated.stageHistory[updated.stageHistory.length - 1].notesEn, 'Bed reserved in PICU');

    const completed = referralService.updateStage(tempRef.id, 'COMPLETED');
    assert.ok(completed);
    assert.equal(completed.stage, 'COMPLETED');
    assert.equal(completed.isOverdue, false);

    assert.equal(referralService.updateStage('REF-MISSING', 'ACCEPTED'), null);
  });

  it('attaches doctor feedback (completing referral) and triggers reminders', () => {
    const tempRef = referralService.createReferral({
      patientId: 'PT-FB-1',
      patientNameEn: 'Feedback Test Patient',
      patientPhone: '9822990033',
      patientVillage: 'Kharadi',
      patientAge: 29,
      patientGender: 'Female',
      abhaId: 'HW-24-00000902',
      referringFacilityEn: 'PHC Kharadi',
      referringDoctorEn: 'Dr. Anand Shinde',
      targetHospitalId: 'HOSP-01',
      targetHospitalNameEn: 'Central District Hospital',
      departmentEn: 'OBGYN',
      urgency: 'ROUTINE',
      primaryReasonEn: 'Specialist review',
      provisionalDiagnosis: 'Mild anemia',
      vitalsSummary: { bp: '118/76 mmHg', pulse: '78 bpm', spO2: '99%' },
      transportNeeded: false,
      ashaEscortAssigned: false,
      stage: 'CREATED',
    });

    const withFeedback = referralService.addDoctorFeedback(tempRef.id, {
      receivingDoctorName: 'Dr. Kavita Joshi',
      receivingHospital: 'Central District Hospital',
      specialty: 'OBGYN',
      outcomeStatus: 'DISCHARGED',
      finalDiagnosisEn: 'Mild gestational hypertension, stabilized',
      treatmentSummaryEn: 'Oral labetalol started, Doppler normal',
      counterReferralAdviceEn: 'Weekly BP check at PHC Shirur',
      followUpDate: '2026-12-20',
    });

    assert.ok(withFeedback);
    assert.equal(withFeedback.stage, 'COMPLETED');
    assert.equal(withFeedback.isOverdue, false);
    assert.equal(withFeedback.feedback?.receivingDoctorName, 'Dr. Kavita Joshi');

    assert.equal(
      referralService.addDoctorFeedback('REF-MISSING', {
        receivingDoctorName: 'Dr. X',
        receivingHospital: 'Hosp',
        specialty: 'Gen',
        outcomeStatus: 'OPD_TREATED',
        finalDiagnosisEn: 'None',
        treatmentSummaryEn: 'None',
        counterReferralAdviceEn: 'None',
        followUpDate: '2026-12-20',
      }),
      null
    );

    const reminder = referralService.triggerReminder(tempRef.id, 'ASHA');
    assert.ok(reminder);
    assert.equal(reminder.recipient, 'ASHA');
    assert.equal(reminder.status, 'DELIVERED');
    assert.equal(referralService.triggerReminder('REF-MISSING', 'PATIENT'), null);
  });

  it('filters referrals by pipeline category/search query and computes summary KPI stats', () => {
    const all = referralService.getAllReferrals();
    const stats = referralService.getSummaryStats(all);
    assert.equal(stats.total, all.length);
    assert.ok(stats.active >= 1);
    assert.ok(stats.completed >= 1);
    assert.ok(stats.overdue >= 1);

    const activeOnly = referralService.filterReferrals(all, 'ACTIVE', '');
    assert.ok(activeOnly.every((r) => r.stage !== 'COMPLETED' && r.stage !== 'CANCELLED' && !r.isOverdue));

    const completedOnly = referralService.filterReferrals(all, 'COMPLETED', '');
    assert.ok(completedOnly.every((r) => r.stage === 'COMPLETED'));

    const overdueOnly = referralService.filterReferrals(all, 'OVERDUE', '');
    assert.ok(overdueOnly.every((r) => r.isOverdue && r.stage !== 'COMPLETED'));

    const searchSunita = referralService.filterReferrals(all, 'ALL', 'Sunita');
    assert.ok(searchSunita.length >= 1);
    assert.ok(searchSunita.every((r) => r.patientNameEn.toLowerCase().includes('sunita')));

    const searchToken = referralService.filterReferrals(all, 'ALL', 'REF-20240615-9102');
    assert.equal(searchToken.length, 1);
  });
});
